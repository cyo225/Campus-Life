import { describe, expect, test } from 'bun:test';
import { CYUT_PRESETS, parseScheduleText } from '../src/utils/syllabusParser';

describe('parseScheduleText', () => {
  test('warns on empty input', () => {
    const result = parseScheduleText('   \n  ');
    expect(result.courses).toHaveLength(0);
    expect(result.warnings).toHaveLength(1);
  });

  test('parses a course line with day, period range and classroom', () => {
    const result = parseScheduleText('資料結構 週一 2-4節 T2-101');
    expect(result.courses).toHaveLength(1);
    const course = result.courses[0];
    expect(course.name).toBe('資料結構');
    expect(course.dayOfWeek).toBe(1);
    expect(course.startPeriod).toBe(2);
    expect(course.endPeriod).toBe(4);
    expect(course.classroom).toBe('T2-101');
    expect(course.credits).toBe(3);
  });

  test('classifies exam and assignment lines separately from courses', () => {
    const result = parseScheduleText(
      ['資料結構 期末考 T2-101', '作業: 專題報告'].join('\n'),
    );
    expect(result.courses).toHaveLength(0);
    expect(result.exams).toHaveLength(1);
    expect(result.exams[0].type).toBe('期末考');
    expect(result.exams[0].location).toBe('T2-101');
    expect(result.assignments).toHaveLength(1);
    expect(result.assignments[0].title).toBe('專題報告');
    expect(result.assignments[0].completed).toBe(false);
  });
});

describe('CYUT_PRESETS', () => {
  test('preset ids are unique and every course slot is valid', () => {
    const ids = CYUT_PRESETS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const preset of CYUT_PRESETS) {
      expect(preset.courses.length).toBeGreaterThan(0);
      for (const course of preset.courses) {
        expect(course.dayOfWeek).toBeGreaterThanOrEqual(1);
        expect(course.dayOfWeek).toBeLessThanOrEqual(7);
        expect(course.startPeriod).toBeGreaterThanOrEqual(1);
        expect(course.endPeriod).toBeGreaterThanOrEqual(course.startPeriod);
        expect(course.endPeriod).toBeLessThanOrEqual(9);
        expect(course.credits).toBeGreaterThan(0);
      }
    }
  });
});
