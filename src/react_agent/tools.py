"""This module provides example tools for web scraping and search functionality.

It includes a basic Tavily search function (as an example)

These tools are intended as free examples to get started. For production use,
consider implementing more robust and specialized tools tailored to your needs.
"""

from langchain_core.tools import tool
from typing import Any, Callable, List, Optional, cast
from react_agent.rag import search_policy
from react_agent.db import find_room, is_room_available, create_booking

@tool 
async def get_room_info(room_name: str) -> str:
    """Get information about a campus room by room name."""
    return find_room(room_name)
@tool
async def check_room_availability(room_name: str, date: str, time: str) -> str:
    """Check if a campus room is available at a specific date and time."""
    available = is_room_available(room_name, date, time)
    if available:
        return f"Phòng {room_name.upper()} có sẵn vào {date} lúc {time}."
    else:
        return f"Phòng {room_name.upper()} không có sẵn vào {date} lúc {time}."

@tool
async def get_student_schedule(student_id: str) -> str:
    """Get the class schedule for a student by student ID."""
    schedules = {
        "SV001": "Hôm nay bạn có môn Database Systems lúc 8:00 tại phòng A101.",
        "SV002": "Hôm nay bạn có môn Web Development lúc 13:00 tại phòng B202.",
    }
    return schedules.get(student_id.upper(), "Không tìm thấy lịch học của sinh viên này.")

@tool
async def create_room_booking(room_name: str, date: str, time: str, user_id: str) -> str:
    """Create a room booking for a user. Only use this after the user confirms."""
    return create_booking(room_name, date, time, user_id)

@tool
async def search_school_policy(question: str) -> str:
    """Search school policy documents and return relevant campus policy information."""
    policies = search_policy(question)
    return policies

# async def search(query: str) -> Optional[dict[str, Any]]:
#     """Search for general web results.

#     This function performs a search using the Tavily search engine, which is designed
#     to provide comprehensive, accurate, and trusted results. It's particularly useful
#     for answering questions about current events.
#     """
#     runtime = get_runtime(Context)
#     wrapped = TavilySearch(max_results=runtime.context.max_search_results)
#     return cast(dict[str, Any], await wrapped.ainvoke({"query": query}))


TOOLS: List[Callable[..., Any]] = [
    get_room_info,
    check_room_availability,
    get_student_schedule,
    create_room_booking,
    search_school_policy,
    ]
