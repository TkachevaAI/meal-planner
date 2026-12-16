from planner import generate_week_plan, validate_plan


def test_generate_week_plan_returns_all_days():
    days = ["monday", "tuesday", "wednesday"]
    plan = generate_week_plan(days, ["breakfast", "lunch"])
    days_in_plan = {m["day"] for m in plan["meals"]}
    assert days_in_plan == set(days)


def test_generate_week_plan_returns_all_meal_types():
    meal_types = ["breakfast", "lunch", "dinner"]
    plan = generate_week_plan(["monday"], meal_types)
    types_in_plan = {m["meal_type"] for m in plan["meals"]}
    assert types_in_plan == set(meal_types)


def test_generate_week_plan_has_correct_number_of_meals():
    days = ["monday", "tuesday"]
    meal_types = ["breakfast", "lunch", "dinner"]
    plan = generate_week_plan(days, meal_types)
    assert len(plan["meals"]) == 2 * 3


def test_validate_plan_accepts_valid_plan():
    plan = generate_week_plan(["monday"], ["breakfast"])
    assert validate_plan(plan) is True


def test_validate_plan_rejects_empty_plan():
    empty_plan = {"week_id": "test", "meals": []}
    assert validate_plan(empty_plan) is False


def test_generate_week_plan_deterministic():
    plan1 = generate_week_plan(["monday"], ["breakfast"])
    plan2 = generate_week_plan(["monday"], ["breakfast"])
    assert plan1["meals"][0]["dish"] == plan2["meals"][0]["dish"]
