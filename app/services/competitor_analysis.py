def identify_content_gaps(
    page_title: str | None,
    content_topic: str | None,
    has_interactive_tool: bool,
    country: str,
) -> list[str]:
    text = f"{page_title or ''} {content_topic or ''}".lower()
    gaps: list[str] = []

    if not has_interactive_tool and "calculator" not in text and "generator" not in text:
        gaps.append("Build an interactive calculator or tool instead of static text")

    if country.upper() in {"UK", "CA", "DE", "FR", "NL", "ES"} and country.lower() not in text:
        gaps.append(f"Add {country.upper()}-specific tax, currency, or regulatory localization")

    if "template" not in text and "checklist" not in text:
        gaps.append("Include downloadable templates or step-by-step checklists")

    if "comparison" not in text and "vs" not in text:
        gaps.append("Add side-by-side cost or provider comparisons for commercial intent")

    if not gaps:
        gaps.append("Improve UX speed, mobile layout, and country-specific examples")

    return gaps