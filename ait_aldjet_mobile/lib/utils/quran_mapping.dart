const List<String> surahNames = [
  'الفاتحة', 'البقرة', 'آل عمران', 'النساء', 'المائدة', 'الأنعام', 'الأعراف', 'الأنفال',
  'التوبة', 'يونس', 'هود', 'يوسف', 'الرعد', 'إبراهيم', 'الحجر', 'النحل', 'الإسراء',
  'الكهف', 'مريم', 'طه', 'الأنبياء', 'الحج', 'المؤمنون', 'النور', 'الفرقان', 'الشعراء',
  'النمل', 'القصص', 'العنكبوت', 'الروم', 'لقمان', 'السجدة', 'الأحزاب', 'سبأ', 'فاطر',
  'يس', 'الصافات', 'ص', 'الزمر', 'غافر', 'فصلت', 'الشورى', 'الزخرف', 'الدخان', 'الجاثية',
  'الأحقاف', 'محمد', 'الفتح', 'الحجرات', 'ق', 'الذاريات', 'الطور', 'النجم', 'القمر',
  'الرحمن', 'الواقعة', 'الحديد', 'المجادلة', 'الحشر', 'الممتحنة', 'الصف', 'الجمعة',
  'المنافقون', 'التغابن', 'الطلاق', 'التحريم', 'الملك', 'القلم', 'الحاقة', 'المعارج',
  'نوح', 'الجن', 'المزمل', 'المدثر', 'القيامة', 'الإنسان', 'المرسلات', 'النبأ', 'النازعات',
  'عبس', 'التكوير', 'الانفطار', 'المطففين', 'الانشقاق', 'البروج', 'الطارق', 'الأعلى',
  'الغاشية', 'الفجر', 'البلد', 'الشمس', 'الليل', 'الضحى', 'الشرح', 'التين', 'العلق',
  'القدر', 'البينة', 'الزلزلة', 'العاديات', 'القارعة', 'التكاثر', 'العصر', 'الهمزة',
  'الفيل', 'قريش', 'الماعون', 'الكوثر', 'الكافرون', 'النصر', 'المسد', 'الإخلاص', 'الفلق', 'الناس'
];

class HizbInfo {
  final int number;
  final String fromSurah;
  final int fromAyah;
  final String toSurah;
  final int toAyah;

  HizbInfo({
    required this.number,
    required this.fromSurah,
    required this.fromAyah,
    required this.toSurah,
    required this.toAyah,
  });
}

final List<HizbInfo> hizbMapping = [
  HizbInfo(number: 1, fromSurah: 'الفاتحة', fromAyah: 1, toSurah: 'البقرة', toAyah: 74),
  HizbInfo(number: 2, fromSurah: 'البقرة', fromAyah: 75, toSurah: 'البقرة', toAyah: 141),
  HizbInfo(number: 3, fromSurah: 'البقرة', fromAyah: 142, toSurah: 'البقرة', toAyah: 202),
  HizbInfo(number: 4, fromSurah: 'البقرة', fromAyah: 203, toSurah: 'البقرة', toAyah: 252),
  HizbInfo(number: 5, fromSurah: 'البقرة', fromAyah: 253, toSurah: 'آل عمران', toAyah: 14),
  HizbInfo(number: 6, fromSurah: 'آل عمران', fromAyah: 15, toSurah: 'آل عمران', toAyah: 92),
  HizbInfo(number: 7, fromSurah: 'آل عمران', fromAyah: 93, toSurah: 'آل عمران', toAyah: 170),
  HizbInfo(number: 8, fromSurah: 'آل عمران', fromAyah: 171, toSurah: 'النساء', toAyah: 23),
  HizbInfo(number: 9, fromSurah: 'النساء', fromAyah: 24, toSurah: 'النساء', toAyah: 87),
  HizbInfo(number: 10, fromSurah: 'النساء', fromAyah: 88, toSurah: 'النساء', toAyah: 147),
  HizbInfo(number: 11, fromSurah: 'النساء', fromAyah: 148, toSurah: 'المائدة', toAyah: 26),
  HizbInfo(number: 12, fromSurah: 'المائدة', fromAyah: 27, toSurah: 'المائدة', toAyah: 81),
  HizbInfo(number: 13, fromSurah: 'المائدة', fromAyah: 82, toSurah: 'الأنعام', toAyah: 35),
  HizbInfo(number: 14, fromSurah: 'الأنعام', fromAyah: 36, toSurah: 'الأنعام', toAyah: 110),
  HizbInfo(number: 15, fromSurah: 'الأنعام', fromAyah: 111, toSurah: 'الأعراف', toAyah: 30),
  HizbInfo(number: 16, fromSurah: 'الأعراف', fromAyah: 31, toSurah: 'الأعراف', toAyah: 87),
  HizbInfo(number: 17, fromSurah: 'الأعراف', fromAyah: 88, toSurah: 'الأعراف', toAyah: 170),
  HizbInfo(number: 18, fromSurah: 'الأعراف', fromAyah: 171, toSurah: 'الأنفال', toAyah: 40),
  HizbInfo(number: 19, fromSurah: 'الأنفال', fromAyah: 41, toSurah: 'التوبة', toAyah: 33),
  HizbInfo(number: 20, fromSurah: 'التوبة', fromAyah: 34, toSurah: 'التوبة', toAyah: 92),
  HizbInfo(number: 21, fromSurah: 'التوبة', fromAyah: 93, toSurah: 'يونس', toAyah: 25),
  HizbInfo(number: 22, fromSurah: 'يونس', fromAyah: 26, toSurah: 'هود', toAyah: 5),
  HizbInfo(number: 23, fromSurah: 'هود', fromAyah: 6, toSurah: 'هود', toAyah: 83),
  HizbInfo(number: 24, fromSurah: 'هود', fromAyah: 84, toSurah: 'يوسف', toAyah: 52),
  HizbInfo(number: 25, fromSurah: 'يوسف', fromAyah: 53, toSurah: 'الرعد', toAyah: 18),
  HizbInfo(number: 26, fromSurah: 'الرعد', fromAyah: 19, toSurah: 'إبراهيم', toAyah: 52),
  HizbInfo(number: 27, fromSurah: 'الحجر', fromAyah: 1, toSurah: 'النحل', toAyah: 50),
  HizbInfo(number: 28, fromSurah: 'النحل', fromAyah: 51, toSurah: 'الإسراء', toAyah: 49),
  HizbInfo(number: 29, fromSurah: 'الإسراء', fromAyah: 50, toSurah: 'الكهف', toAyah: 31),
  HizbInfo(number: 30, fromSurah: 'الكهف', fromAyah: 32, toSurah: 'الكهف', toAyah: 74),
  HizbInfo(number: 31, fromSurah: 'الكهف', fromAyah: 75, toSurah: 'طه', toAyah: 54),
  HizbInfo(number: 32, fromSurah: 'طه', fromAyah: 55, toSurah: 'الأنبياء', toAyah: 50),
  HizbInfo(number: 33, fromSurah: 'الأنبياء', fromAyah: 51, toSurah: 'الحج', toAyah: 18),
  HizbInfo(number: 34, fromSurah: 'الحج', fromAyah: 19, toSurah: 'المؤمنون', toAyah: 74),
  HizbInfo(number: 35, fromSurah: 'المؤمنون', fromAyah: 75, toSurah: 'النور', toAyah: 35),
  HizbInfo(number: 36, fromSurah: 'النور', fromAyah: 36, toSurah: 'الفرقان', toAyah: 20),
  HizbInfo(number: 37, fromSurah: 'الفرقان', fromAyah: 21, toSurah: 'الشعراء', toAyah: 110),
  HizbInfo(number: 38, fromSurah: 'الشعراء', fromAyah: 111, toSurah: 'النمل', toAyah: 55),
  HizbInfo(number: 39, fromSurah: 'النمل', fromAyah: 56, toSurah: 'القصص', toAyah: 50),
  HizbInfo(number: 40, fromSurah: 'القصص', fromAyah: 51, toSurah: 'العنكبوت', toAyah: 45),
  HizbInfo(number: 41, fromSurah: 'العنكبوت', fromAyah: 46, toSurah: 'الروم', toAyah: 60),
  HizbInfo(number: 42, fromSurah: 'لقمان', fromAyah: 1, toSurah: 'السجدة', toAyah: 30),
  HizbInfo(number: 43, fromSurah: 'الأحزاب', fromAyah: 1, toSurah: 'الأحزاب', toAyah: 30),
  HizbInfo(number: 44, fromSurah: 'الأحزاب', fromAyah: 31, toSurah: 'سبأ', toAyah: 23),
  HizbInfo(number: 45, fromSurah: 'سبأ', fromAyah: 24, toSurah: 'يس', toAyah: 27),
  HizbInfo(number: 46, fromSurah: 'يس', fromAyah: 28, toSurah: 'الصافات', toAyah: 144),
  HizbInfo(number: 47, fromSurah: 'الصافات', fromAyah: 145, toSurah: 'الزمر', toAyah: 31),
  HizbInfo(number: 48, fromSurah: 'الزمر', fromAyah: 32, toSurah: 'غافر', toAyah: 40),
  HizbInfo(number: 49, fromSurah: 'غافر', fromAyah: 41, toSurah: 'فصلت', toAyah: 46),
  HizbInfo(number: 50, fromSurah: 'فصلت', fromAyah: 47, toSurah: 'الشورى', toAyah: 53),
  HizbInfo(number: 51, fromSurah: 'الزخرف', fromAyah: 1, toSurah: 'الدخان', toAyah: 59),
  HizbInfo(number: 52, fromSurah: 'الجاثية', fromAyah: 1, toSurah: 'الأحقاف', toAyah: 35),
  HizbInfo(number: 53, fromSurah: 'محمد', fromAyah: 1, toSurah: 'الفتح', toAyah: 29),
  HizbInfo(number: 54, fromSurah: 'الحجرات', fromAyah: 1, toSurah: 'الذاريات', toAyah: 30),
  HizbInfo(number: 55, fromSurah: 'الذاريات', fromAyah: 31, toSurah: 'الواقعة', toAyah: 74),
  HizbInfo(number: 56, fromSurah: 'الجمعة', fromAyah: 1, toSurah: 'التحريم', toAyah: 12),
  HizbInfo(number: 57, fromSurah: 'الملك', fromAyah: 1, toSurah: 'نوح', toAyah: 28),
  HizbInfo(number: 58, fromSurah: 'الجن', fromAyah: 1, toSurah: 'المرسلات', toAyah: 50),
  HizbInfo(number: 59, fromSurah: 'النبأ', fromAyah: 1, toSurah: 'الطارق', toAyah: 17),
  HizbInfo(number: 60, fromSurah: 'الأعلى', fromAyah: 1, toSurah: 'الناس', toAyah: 6),
];

// Exact port of desktop calculateCompletedAhzab from quranMapping.ts
Set<int> calculateCompletedAhzab(List<dynamic> memorizationRecords, [List<dynamic>? memorizationPlans]) {
  final Set<int> completedAhzab = {};

  // 1. من سجلات الحفظ المكتملة
  for (var record in memorizationRecords) {
    // Handle both camelCase (desktop) and snake_case (Supabase)
    final isCompletedRaw = record['isCompleted'] ?? record['is_completed'];
    final isCompleted = isCompletedRaw == true || isCompletedRaw == 1 ||
        (isCompletedRaw != null && isCompletedRaw.toString().toLowerCase() == 'true');

    final hizbRaw = record['hizb'];
    final hasHizb = hizbRaw != null && hizbRaw.toString().trim().isNotEmpty;

    if (isCompleted && hasHizb && record['type'] != 'ijazah_khitmah') {
      final fromMatch = RegExp(r'\d+').firstMatch(hizbRaw.toString());
      if (fromMatch != null) {
        final fromHizb = int.tryParse(fromMatch.group(0)!) ?? -1;
        if (fromHizb != -1) {
          final toHizbRaw = record['toHizb'] ?? record['to_hizb'];
          if (toHizbRaw != null && toHizbRaw.toString().trim().isNotEmpty) {
            final toMatch = RegExp(r'\d+').firstMatch(toHizbRaw.toString());
            if (toMatch != null) {
              final toHizb = int.tryParse(toMatch.group(0)!) ?? fromHizb;
              final start = fromHizb < toHizb ? fromHizb : toHizb;
              final end = fromHizb > toHizb ? fromHizb : toHizb;
              for (int i = start; i <= end; i++) {
                completedAhzab.add(i);
              }
            } else {
              completedAhzab.add(fromHizb);
            }
          } else {
            completedAhzab.add(fromHizb);
          }
        }
      }
    }
  }

  // 2. من خطط الحفظ المكتملة (status = 'completed')
  if (memorizationPlans != null) {
    for (var plan in memorizationPlans) {
      final targetHizb = plan['targetHizb'] ?? plan['target_hizb'];
      if (plan['status'] == 'completed' && targetHizb != null && targetHizb.toString().trim().isNotEmpty) {
        final fromMatch = RegExp(r'\d+').firstMatch(targetHizb.toString());
        if (fromMatch != null) {
          final fromHizb = int.tryParse(fromMatch.group(0)!) ?? -1;
          if (fromHizb != -1) {
            completedAhzab.add(fromHizb);
          }
        }
      }
    }
  }

  return completedAhzab;
}

// Exact port of desktop getHizbProgress from quranMapping.ts
Map<String, dynamic> getHizbProgress(int hizbNumber, List<dynamic> memorizationRecords, [List<dynamic>? memorizationPlans]) {
  if (hizbNumber < 1 || hizbNumber > 60) {
    return {'totalSurahs': 0, 'memorizedSurahs': 0, 'isFullyCompleted': false, 'percentage': 0.0};
  }

  final info = hizbMapping[hizbNumber - 1];

  // Desktop calls calculateCompletedAhzab(memorizationRecords, []) — empty plans array
  final completedAhzab = calculateCompletedAhzab(memorizationRecords, []);
  final isFullyCompleted = completedAhzab.contains(hizbNumber);

  final startIndex = surahNames.indexOf(info.fromSurah);
  final endIndex = surahNames.indexOf(info.toSurah);

  if (startIndex == -1 || endIndex == -1) {
    return {'totalSurahs': 0, 'memorizedSurahs': 0, 'isFullyCompleted': isFullyCompleted, 'percentage': isFullyCompleted ? 100.0 : 0.0};
  }

  final totalSurahsInHizb = endIndex - startIndex + 1;

  if (isFullyCompleted) {
    return {'totalSurahs': totalSurahsInHizb, 'memorizedSurahs': totalSurahsInHizb, 'isFullyCompleted': true, 'percentage': 100.0};
  }

  final memorizedSurahIndices = <int>{};

  for (var record in memorizationRecords) {
    final surahRaw = record['surah'];
    if (surahRaw == null || record['type'] == 'ijazah_khitmah') continue;

    final sIdx = surahNames.indexOf(surahRaw.toString().replaceAll('سورة ', '').replaceAll('سورة', '').trim());
    final toSurahRaw = record['toSurah'] ?? record['to_surah'];
    final eIdx = (toSurahRaw != null && toSurahRaw.toString().trim().isNotEmpty)
        ? surahNames.indexOf(toSurahRaw.toString().replaceAll('سورة ', '').replaceAll('سورة', '').trim())
        : sIdx;

    if (sIdx != -1 && eIdx != -1) {
      final start = sIdx < eIdx ? sIdx : eIdx;
      final end = sIdx > eIdx ? sIdx : eIdx;
      for (int i = start; i <= end; i++) {
        memorizedSurahIndices.add(i);
      }
    } else if (sIdx != -1) {
      memorizedSurahIndices.add(sIdx);
    }
  }

  int memorizedInHizb = 0;
  for (int i = startIndex; i <= endIndex; i++) {
    if (memorizedSurahIndices.contains(i)) memorizedInHizb++;
  }

  // Desktop uses Math.round() — match exactly
  final percentage = totalSurahsInHizb > 0
      ? ((memorizedInHizb / totalSurahsInHizb) * 100).roundToDouble()
      : 0.0;

  return {'totalSurahs': totalSurahsInHizb, 'memorizedSurahs': memorizedInHizb, 'isFullyCompleted': false, 'percentage': percentage};
}

// Backward-compatible helper
double getHizbCompletionPercentage(int hizbNumber, List<dynamic> memorizationRecords, [List<dynamic>? memorizationPlans]) {
  return (getHizbProgress(hizbNumber, memorizationRecords, memorizationPlans)['percentage'] as double);
}

String formatHizbRange(int hizbNumber) {
  if (hizbNumber < 1 || hizbNumber > 60) return '';
  final info = hizbMapping[hizbNumber - 1];
  return '${info.fromSurah} : ${info.fromAyah} - ${info.toSurah} : ${info.toAyah}';
}
