# 🍳 Cooking To-Do List AI

An AI-powered micro-app that helps users generate personalized cooking to-do lists based on their daily preferences, dietary needs, and budget.

## ✨ Features

### 🍽️ Meal Planning
- **Breakfast, Lunch & Dinner Plans**: Automatically generates a full day of meals
- **Three Complexity Levels**: Simple (15-20 mins), Moderate (30-45 mins), Complex (60+ mins)
- **Ingredient Lists**: Each meal includes detailed ingredients and nutritional info
- **Time Management**: Displays prep and cook time for all meals

### 🛒 Smart Grocery List
- **Categorized Items**: Organized by Produce, Dairy, Meat, Pantry, and Other
- **Cost Tracking**: Estimated cost for each item
- **Interactive Checklist**: Check off items as you shop
- **Total Cost Display**: See exactly how much you'll spend

### 🔄 Intelligent Substitutions
- **Alternative Ingredients**: Get substitute options for dietary restrictions
- **Cost Comparison**: See how substitutions affect your budget
- **Reason Explanations**: Understand why each alternative is suggested

### 💰 Budget Feasibility
- **Real-time Budget Checking**: Know if your meal plan fits your budget
- **Smart Suggestions**: Get tips to optimize your spending
- **Cost Analysis**: Detailed breakdown of meal costs

### 🎯 User Preferences
- **Budget Control**: Set your daily budget (adjustable from $10-$100)
- **Dietary Restrictions**: Vegetarian, Vegan, Gluten-free, Dairy-free, Nut-free
- **Cuisine Preferences**: Italian, Asian, Mexican, Indian, Mediterranean
- **Servings**: Adjust recipes for different group sizes
- **Time Availability**: Plan based on how much time you have

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project:**
```bash
cd prompt_wars_warmup
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open in browser:**
Visit [http://localhost:3000](http://localhost:3000)

## 📋 How to Use

1. **Set Your Preferences** (Left Panel):
   - Adjust your daily budget using the slider
   - Choose the number of servings
   - Set your available cooking time
   - Select meal complexity level
   - Check any dietary restrictions
   - Pick your preferred cuisines

2. **Generate Your Meal Plan**:
   - Click the "✨ Generate Meal Plan" button
   - Wait for AI to create your personalized plan

3. **Review Your Plan** (Right Panel):
   - **Meals Tab**: View your breakfast, lunch, and dinner
   - **Grocery List Tab**: See all items organized by category
   - **Substitutions Tab**: Find alternative ingredients
   - **Budget Tab**: Check budget feasibility and get money-saving tips

4. **Shop & Cook**:
   - Use the interactive grocery checklist
   - Follow meal instructions
   - Consider suggested substitutions

## 🏗️ Project Structure

```
cooking-todo-ai/
├── app/
│   ├── api/
│   │   └── meal-plan/
│   │       └── route.ts          # API endpoint for meal generation
│   ├── components/
│   │   ├── MealPlanForm.tsx       # User input form
│   │   ├── MealPlanResult.tsx     # Results display container
│   │   ├── MealCard.tsx           # Individual meal display
│   │   ├── GroceryList.tsx        # Grocery list component
│   │   ├── Substitutions.tsx      # Substitution options
│   │   └── BudgetFeasibility.tsx  # Budget analysis
│   ├── lib/
│   │   └── mealPlannerAI.ts       # Core AI logic and meal generation
│   ├── types/
│   │   └── index.ts               # TypeScript interfaces
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page component
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── next.config.js                 # Next.js config
├── tailwind.config.js             # Tailwind CSS config
├── postcss.config.js              # PostCSS config
└── README.md                      # This file
```

## 🎨 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) - React framework for production
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- **Frontend**: React 18 with Hooks
- **Backend**: Next.js API Routes
- **Data**: In-memory meal database (easily upgradeable to API integration)

## 🧠 How It Works

### Meal Generation Algorithm

1. **Load Meal Database**: Based on complexity preference, select appropriate meals
2. **Calculate Totals**: Compute combined cost, time, and ingredients
3. **Generate Grocery List**: Extract unique ingredients and categorize
4. **Create Substitutions**: Provide dietary alternatives with cost analysis
5. **Budget Analysis**: Check against user budget and provide suggestions

### API Flow

```
User Preferences → POST /api/meal-plan → Generate Meal Plan → Return JSON Response
```

## 🔒 Error Handling

- Invalid budget validation
- Meal complexity validation  
- API error handling with user-friendly messages
- Loading states and error messages

## 📈 Future Enhancements

- [ ] Integration with OpenAI API for advanced meal suggestions
- [ ] User authentication and saved meal plans
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Recipe details and cooking instructions
- [ ] Nutritional information and macros
- [ ] Shopping list export (PDF/Email)
- [ ] Kitchen inventory tracking
- [ ] Leftover management suggestions
- [ ] Seasonal ingredient recommendations
- [ ] Restaurant integration for meal alternatives

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect to Vercel
3. Deploy automatically

```bash
npm run build
npm start
```

### Deploy to Other Platforms

The app can be deployed to any Node.js hosting platform (Heroku, Railway, AWS, etc.)

## 📝 Configuration

### Environment Variables (Optional)

Create a `.env.local` file for future API integrations:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
OPENAI_API_KEY=your_api_key_here
```

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
npm run dev -- -p 3001
```

**Styles not loading:**
```bash
npm run dev
# Clear browser cache and refresh
```

**Build errors:**
```bash
rm -rf .next node_modules
npm install
npm run build
```

## 📄 License

MIT License - feel free to use for personal and commercial projects

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ❤️ by AI Cooking Assistant**

Happy cooking! 🍳👨‍🍳
