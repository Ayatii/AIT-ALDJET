import 'dart:convert';
import 'dart:io';

// Mock script to just test string mapping for hizbs since I can't hit real supabase easily without env map.
void main() {
  final record = {'surah': ' الفاتحة ', 'title': 'سورة البقرة ', 'type': 'memorization'};
  var surahRaw = record['surah'] ?? record['title'];
  surahRaw = surahRaw.toString().replaceAll('سورة ', '').replaceAll('سورة', '').trim();
  print('Parsed Surah: "$surahRaw"');
  
  final surahNames = [
    'الفاتحة', 'البقرة', 'آل عمران', 'النساء', 'المائدة', 'الأنعام', 'الأعراف', 'الأنفال'
  ];
  
  print('Index: ${surahNames.indexOf(surahRaw)}');
}
