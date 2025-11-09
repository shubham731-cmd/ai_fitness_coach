import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Check if this is a quote-only request
    if (body.quoteOnly) {
      const quote = await generateMotivationQuote()
      return NextResponse.json({ quote })
    }

    const {
      name,
      age,
      gender,
      height,
      weight,
      goal,
      fitnessLevel,
      location,
      diet,
      medicalHistory,
      stressLevel,
    } = body

    // Generate workout plan
    const workoutPlan = await generateWorkoutPlan({
      goal,
      fitnessLevel,
      location,
      age,
      gender,
    })

    // Generate diet plan
    const dietPlan = await generateDietPlan({
      goal,
      diet,
      height,
      weight,
      age,
      gender,
    })

    // Generate AI tips
    const aiTips = await generateAITips({
      goal,
      fitnessLevel,
      stressLevel,
      medicalHistory,
    })

    const response = {
      userInfo: {
        name,
        goal: formatGoal(goal),
        fitnessLevel: formatLevel(fitnessLevel),
        location: formatLocation(location),
      },
      workoutPlan,
      dietPlan,
      aiTips,
      generatedAt: new Date().toISOString(),
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Error generating plan:", error)
    return NextResponse.json(
      { error: "Failed to generate plan" },
      { status: 500 }
    )
  }
}

async function generateWorkoutPlan(params: any) {
  const { goal, fitnessLevel, location, age, gender } = params

  const prompt = `Generate a detailed 7-day workout plan for a ${age}-year-old ${gender} with the following details:
- Fitness Goal: ${goal}
- Fitness Level: ${fitnessLevel}
- Workout Location: ${location}

For each day, provide:
- Day name (e.g., Day 1: Chest & Triceps)
- 4-6 exercises with:
  - Exercise name
  - Sets and reps
  - Rest time
  - Brief technique notes

Return the response in JSON format with this structure:
{
  "days": [
    {
      "day": "Day 1: Chest & Triceps",
      "exercises": [
        {
          "name": "Barbell Bench Press",
          "sets": "4",
          "reps": "8-10",
          "rest": "90 seconds",
          "notes": "Keep back flat, lower bar to chest level"
        }
      ]
    }
  ]
}

Make it challenging but appropriate for the fitness level.`

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a professional fitness trainer. Generate workout plans in valid JSON format only.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error("OpenAI API request failed")
    }

    const data = await response.json()
    const content = data.choices[0].message.content

    // Try to parse JSON from the response
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error("Failed to parse workout plan JSON:", e)
    }

    // Fallback workout plan
    return getFallbackWorkoutPlan(fitnessLevel, location)
  } catch (error) {
    console.error("Error calling OpenAI API:", error)
    return getFallbackWorkoutPlan(fitnessLevel, location)
  }
}

async function generateDietPlan(params: any) {
  const { goal, diet, height, weight, age, gender } = params

  const bmi = weight / ((height / 100) * (height / 100))

  const prompt = `Generate a detailed daily diet plan for a ${age}-year-old ${gender} with:
- Weight: ${weight}kg, Height: ${height}cm, BMI: ${bmi.toFixed(1)}
- Fitness Goal: ${goal}
- Dietary Preference: ${diet}

Provide meals for:
- Breakfast
- Mid-Morning Snack
- Lunch
- Evening Snack
- Dinner

For each meal, include:
- 3-4 food items appropriate for the dietary preference
- Estimated calories

Return in JSON format:
{
  "meals": [
    {
      "mealType": "Breakfast",
      "items": ["Oatmeal with berries", "Greek yogurt", "Green tea"],
      "calories": "350-400 kcal"
    }
  ]
}

Ensure meals align with the fitness goal (e.g., high protein for muscle gain, calorie deficit for weight loss).`

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a professional nutritionist. Generate diet plans in valid JSON format only.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error("OpenAI API request failed")
    }

    const data = await response.json()
    const content = data.choices[0].message.content

    // Try to parse JSON from the response
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error("Failed to parse diet plan JSON:", e)
    }

    // Fallback diet plan
    return getFallbackDietPlan(diet, goal)
  } catch (error) {
    console.error("Error calling OpenAI API:", error)
    return getFallbackDietPlan(diet, goal)
  }
}

async function generateAITips(params: any) {
  const { goal, fitnessLevel, stressLevel, medicalHistory } = params

  const prompt = `Provide 5 concise fitness and lifestyle tips for someone with:
- Fitness Goal: ${goal}
- Fitness Level: ${fitnessLevel}
- Stress Level: ${stressLevel}
${medicalHistory ? `- Medical History: ${medicalHistory}` : ""}

Include tips on:
1. Exercise form and safety
2. Recovery and rest
3. Mindset and motivation
4. Lifestyle habits
5. Progress tracking

Keep each tip to 1-2 sentences. Return as a JSON array of strings.`

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a professional fitness coach providing helpful tips.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error("OpenAI API request failed")
    }

    const data = await response.json()
    const content = data.choices[0].message.content

    try {
      const jsonMatch = content.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error("Failed to parse tips JSON:", e)
    }

    return getFallbackTips()
  } catch (error) {
    console.error("Error calling OpenAI API:", error)
    return getFallbackTips()
  }
}

async function generateMotivationQuote() {
  const prompt = "Generate one inspiring fitness motivation quote. Return only the quote text, no attribution or extra formatting."

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a motivational fitness coach.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.9,
        max_tokens: 100,
      }),
    })

    if (!response.ok) {
      throw new Error("OpenAI API request failed")
    }

    const data = await response.json()
    return data.choices[0].message.content.replace(/["']/g, "").trim()
  } catch (error) {
    console.error("Error generating quote:", error)
    const fallbackQuotes = [
      "The only bad workout is the one that didn't happen.",
      "Your body can stand almost anything. It's your mind you have to convince.",
      "Success is the sum of small efforts repeated day in and day out.",
    ]
    return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]
  }
}

// Helper functions
function formatGoal(goal: string): string {
  return goal.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
}

function formatLevel(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1)
}

function formatLocation(location: string): string {
  return location.charAt(0).toUpperCase() + location.slice(1)
}

// Fallback functions
function getFallbackWorkoutPlan(fitnessLevel: string, location: string) {
  return {
    days: [
      {
        day: "Day 1: Upper Body",
        exercises: [
          {
            name: "Push-ups",
            sets: "3",
            reps: "10-15",
            rest: "60 seconds",
            notes: "Keep core tight, lower chest to ground",
          },
          {
            name: "Dumbbell Rows",
            sets: "3",
            reps: "10-12",
            rest: "60 seconds",
            notes: "Pull elbow back, squeeze shoulder blade",
          },
        ],
      },
      {
        day: "Day 2: Lower Body",
        exercises: [
          {
            name: "Squats",
            sets: "3",
            reps: "12-15",
            rest: "90 seconds",
            notes: "Keep chest up, knees behind toes",
          },
          {
            name: "Lunges",
            sets: "3",
            reps: "10 each leg",
            rest: "60 seconds",
            notes: "Step forward, drop back knee to ground",
          },
        ],
      },
    ],
  }
}

function getFallbackDietPlan(diet: string, goal: string) {
  return {
    meals: [
      {
        mealType: "Breakfast",
        items: ["Oatmeal with berries", "Greek yogurt", "Green tea"],
        calories: "350-400 kcal",
      },
      {
        mealType: "Mid-Morning Snack",
        items: ["Apple", "Handful of almonds"],
        calories: "150-200 kcal",
      },
      {
        mealType: "Lunch",
        items: ["Grilled chicken breast", "Brown rice", "Mixed vegetables", "Salad"],
        calories: "500-600 kcal",
      },
      {
        mealType: "Evening Snack",
        items: ["Protein shake", "Banana"],
        calories: "200-250 kcal",
      },
      {
        mealType: "Dinner",
        items: ["Baked fish", "Quinoa", "Steamed broccoli", "Sweet potato"],
        calories: "450-550 kcal",
      },
    ],
  }
}

function getFallbackTips() {
  return [
    "Always warm up before workouts to prevent injuries and improve performance.",
    "Aim for 7-9 hours of sleep each night for optimal recovery and muscle growth.",
    "Stay consistent with your routine - results come from showing up every day.",
    "Stay hydrated by drinking at least 8 glasses of water throughout the day.",
    "Track your progress with photos and measurements, not just the scale.",
  ]
}
