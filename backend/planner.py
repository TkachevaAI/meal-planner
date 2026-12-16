from typing import Dict, List

DISH_DB: Dict[str, List[str]] = {
    "breakfast": ["Овсянка", "Яичница", "Блины", "Творог с фруктами", "Смузи"],
    "lunch": ["Борщ", "Суп куриный", "Паста", "Рис с овощами", "Гречка с грибами"],
        "dinner": [
        "Куриная грудка с овощами",
        "Рыба на пару",
        "Котлеты с пюре",
        "Омлет",
        "Салат с тунцом",
    ],
}


def generate_week_plan(days: List[str], meal_types: List[str]) -> dict:
    """Генерирует план на неделю, циклически перебирая блюда."""
    meals = []
    for day in days:
        for meal_type in meal_types:
            dishes = DISH_DB.get(meal_type, ["Неизвестное блюдо"])
            idx = (days.index(day) + meal_types.index(meal_type)) % len(dishes)
            meals.append({
                "day": day,
                "meal_type": meal_type,
                "dish": dishes[idx],
            })
    return {"week_id": "current", "meals": meals}


def validate_plan(plan: dict) -> bool:
    """Проверяет, что план содержит хотя бы один день и один тип приёма пищи."""
    if not plan.get("meals"):
        return False
    days_present = {m["day"] for m in plan["meals"]}
    types_present = {m["meal_type"] for m in plan["meals"]}
    return len(days_present) >= 1 and len(types_present) >= 1
