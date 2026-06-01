class Student {
  final int id;
  final String firstName;
  final String lastName;
  final String? uid;
  final int totalPoints;
  final String? birthDate;
  final String? phone;
  final String? address;
  final String? guardian;
  final String? photo;
  final String? parentEmail;
  final String? enrolledAt;

  Student({
    required this.id,
    required this.firstName,
    required this.lastName,
    this.uid,
    this.totalPoints = 0,
    this.birthDate,
    this.phone,
    this.address,
    this.guardian,
    this.photo,
    this.parentEmail,
    this.enrolledAt,
  });

  factory Student.fromJson(Map<String, dynamic> json) {
    return Student(
      id: json['id'],
      firstName: json['first_name'],
      lastName: json['last_name'],
      uid: json['uid'],
      totalPoints: json['total_points'] ?? 0,
      birthDate: json['birth_date'],
      phone: json['phone'],
      address: json['address'],
      guardian: json['guardian'],
      photo: json['photo'],
      parentEmail: json['parent_email'],
      enrolledAt: json['enrolled_at'],
    );
  }

  String get fullName => '$firstName $lastName';
}

class Group {
  final int id;
  final String name;
  final String? subject;

  Group({required this.id, required this.name, this.subject});

  factory Group.fromJson(Map<String, dynamic> json) {
    return Group(
      id: json['id'],
      name: json['name'],
      subject: json['subject'],
    );
  }
}
