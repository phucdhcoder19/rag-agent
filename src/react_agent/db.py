# Bản đầu tiên có thể để mock repository trước.
# Sau đó mới thay bằng SQLAlchemy/MySQL thật.

ROOMS = {
    "A101": "Phòng A101 có 40 chỗ ngồi, máy chiếu và điều hòa.",
    "B202": "Phòng B202 có 25 chỗ ngồi và bảng trắng.",
}

BOOKINGS = {
    "A101": ["2026-05-16 09:00"],
    "B202": [],
}


def find_room(room_name: str) -> str:
    return ROOMS.get(room_name.upper(), "Không tìm thấy phòng.")


def is_room_available(room_name: str, date: str, time: str) -> bool:
    key = f"{date} {time}"
    return key not in BOOKINGS.get(room_name.upper(), [])

def create_booking(room_name: str, date: str, time: str, user_id: str) -> str:
    room = room_name.upper()
    key = f"{date} {time}"

    if room not in BOOKINGS:
        BOOKINGS[room] = []

    if key in BOOKINGS[room]:
        return f"Phòng {room} đã được đặt vào {date} lúc {time}."

    BOOKINGS[room].append(key)
    return f"Đã tạo đặt phòng {room} cho user {user_id} vào {date} lúc {time}."
