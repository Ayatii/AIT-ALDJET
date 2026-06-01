import 'dart:ui' as ui;
import 'package:flutter/material.dart';
import '../../models/models.dart';
import '../../services/database_service.dart';

class AddMemorizationEntryScreen extends StatefulWidget {
  final Student student;

  const AddMemorizationEntryScreen({super.key, required this.student});

  @override
  State<AddMemorizationEntryScreen> createState() => _AddMemorizationEntryScreenState();
}

class _AddMemorizationEntryScreenState extends State<AddMemorizationEntryScreen> {
  final _dbService = DatabaseService();
  final _surahController = TextEditingController();
  final _notesController = TextEditingController();
  final _pagesController = TextEditingController();
  
  String _evaluation = 'ممتاز';
  String _type = 'memorization';
  bool _isSaving = false;

  final Map<String, String> _evaluations = {
    'Excellent': 'ممتاز',
    'Très Bien': 'جيد جداً',
    'Bien': 'جيد',
    'Moyen': 'مقبول',
    'Faible': 'ضعيف',
  };

  final Map<String, String> _types = {
    'memorization': 'حفظ جديد',
    'revision': 'مراجعة',
  };

  Future<void> _saveEntry() async {
    if (_surahController.text.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('يرجى إدخال السورة أو الجزء')),
      );
      return;
    }

    setState(() => _isSaving = true);
    try {
      // Find the English key for the evaluation to keep DB consistent if needed, 
      // or just send the Arabic if the backend handles it. 
      // Based on previous code, it uses 'Excellent' etc.
      String evalKey = _evaluations.entries.firstWhere((e) => e.value == _evaluation).key;

      await _dbService.addMemorizationEntry(
        studentId: widget.student.id,
        surah: _surahController.text.trim(),
        evaluation: evalKey,
        notes: _notesController.text.trim(),
        pages: int.tryParse(_pagesController.text),
        type: _type,
      );

      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('تم تسجيل المتابعة بنجاح!')),
        );
        Navigator.pop(context);
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('حدث خطأ أثناء الحفظ')),
        );
      }
    } finally {
      if (mounted) setState(() => _isSaving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Directionality(
      textDirection: ui.TextDirection.rtl,
      child: Scaffold(
        backgroundColor: Colors.grey[50],
        appBar: AppBar(
          title: Text('تسجيل متابعة: ${widget.student.fullName}'),
          backgroundColor: const Color(0xFF1E3A8A),
          foregroundColor: Colors.white,
          automaticallyImplyLeading: false,
          leading: IconButton(
            icon: const Icon(Icons.arrow_forward),
            onPressed: () => Navigator.pop(context),
          ),
        ),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            children: [
              _buildCard([
                DropdownButtonFormField<String>(
                  value: _type,
                  decoration: const InputDecoration(
                    labelText: 'نوع المتابعة',
                    border: OutlineInputBorder(),
                    prefixIcon: Icon(Icons.category),
                  ),
                  items: _types.entries.map((e) {
                    return DropdownMenuItem(value: e.key, child: Text(e.value));
                  }).toList(),
                  onChanged: (val) {
                    if (val != null) setState(() => _type = val);
                  },
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: _surahController,
                  decoration: const InputDecoration(
                    labelText: 'السورة / الحزب / الآيات',
                    border: OutlineInputBorder(),
                    prefixIcon: Icon(Icons.book),
                  ),
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: _pagesController,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(
                    labelText: 'عدد الصفحات',
                    border: OutlineInputBorder(),
                    prefixIcon: Icon(Icons.insert_drive_file),
                  ),
                ),
              ]),
              const SizedBox(height: 16),
              _buildCard([
                DropdownButtonFormField<String>(
                  value: _evaluation,
                  decoration: const InputDecoration(
                    labelText: 'التقييم',
                    border: OutlineInputBorder(),
                    prefixIcon: Icon(Icons.star),
                  ),
                  items: _evaluations.values.map((e) {
                    return DropdownMenuItem(value: e, child: Text(e));
                  }).toList(),
                  onChanged: (val) {
                    if (val != null) setState(() => _evaluation = val);
                  },
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: _notesController,
                  maxLines: 3,
                  decoration: const InputDecoration(
                    labelText: 'ملاحظات إضافية',
                    border: OutlineInputBorder(),
                    prefixIcon: Icon(Icons.comment),
                  ),
                ),
              ]),
              const SizedBox(height: 32),
              SizedBox(
                width: double.infinity,
                height: 55,
                child: ElevatedButton(
                  onPressed: _isSaving ? null : _saveEntry,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF1E3A8A),
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                    elevation: 2,
                  ),
                  child: _isSaving
                      ? const CircularProgressIndicator(color: Colors.white)
                      : const Text('حفظ البيانات', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildCard(List<Widget> children) {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 10, offset: const Offset(0, 4))],
      ),
      child: Column(children: children),
    );
  }
}
