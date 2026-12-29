type HeartRateReading = {
  time: string;
  low: number;
  high: number;
  workout?: string;
};

type DailyHeartRateReading = Omit<HeartRateReading, "time"> & { daysAgo: number };

export const restingBaseline = 58;

// Keep readings in consecutive 15-minute slots from midnight. Each time is the start of its slot.
const heartRateData: HeartRateReading[] = [
  { time: "00:00", low: 62, high: 74 },
  { time: "00:15", low: 58, high: 75 },
  { time: "00:30", low: 54, high: 60 },
  { time: "00:45", low: 58, high: 72 },
  { time: "01:00", low: 62, high: 78 },
  { time: "01:15", low: 57, high: 63 },
  { time: "01:30", low: 54, high: 70 },
  { time: "01:45", low: 59, high: 73 },
  { time: "02:00", low: 62, high: 68 },
  { time: "02:15", low: 57, high: 74 },
  { time: "02:30", low: 54, high: 66 },
  { time: "02:45", low: 59, high: 66 },
  { time: "03:00", low: 62, high: 80 },
  { time: "03:15", low: 57, high: 67 },
  { time: "03:30", low: 54, high: 63 },
  { time: "03:45", low: 60, high: 78 },
  { time: "04:00", low: 62, high: 70 },
  { time: "04:15", low: 56, high: 66 },
  { time: "04:30", low: 55, high: 73 },
  { time: "04:45", low: 60, high: 67 },
  { time: "05:00", low: 61, high: 73 },
  { time: "05:15", low: 56, high: 73 },
  { time: "05:30", low: 55, high: 61 },
  { time: "05:45", low: 60, high: 74 },
  { time: "06:00", low: 75, high: 104 },
  { time: "06:15", low: 72, high: 87 },
  { time: "06:30", low: 65, high: 76 },
  { time: "06:45", low: 64, high: 92 },
  { time: "07:00", low: 71, high: 92 },
  { time: "07:15", low: 75, high: 84 },
  { time: "07:30", low: 71, high: 94 },
  { time: "07:45", low: 64, high: 90 },
  { time: "08:00", low: 112, high: 142, workout: "Outdoor run" },
  { time: "08:15", low: 106, high: 138 },
  { time: "08:30", low: 85, high: 110 },
  { time: "08:45", low: 69, high: 83 },
  { time: "09:00", low: 63, high: 75 },
  { time: "09:15", low: 66, high: 94 },
  { time: "09:30", low: 73, high: 93 },
  { time: "09:45", low: 74, high: 83 },
  { time: "10:00", low: 68, high: 93 },
  { time: "10:15", low: 63, high: 88 },
  { time: "10:30", low: 67, high: 76 },
  { time: "10:45", low: 74, high: 93 },
  { time: "11:00", low: 74, high: 102 },
  { time: "11:15", low: 67, high: 80 },
  { time: "11:30", low: 63, high: 77 },
];

// Oldest first so the last seven entries form the weekly view. Zero days ago is today.
const dailyReadings: DailyHeartRateReading[] = [
  { daysAgo: 29, low: 53, high: 151 },
  { daysAgo: 28, low: 52, high: 127 },
  { daysAgo: 27, low: 52, high: 161 },
  { daysAgo: 26, low: 49, high: 151 },
  { daysAgo: 25, low: 51, high: 131 },
  { daysAgo: 24, low: 53, high: 123 },
  { daysAgo: 23, low: 53, high: 149 },
  { daysAgo: 22, low: 56, high: 135 },
  { daysAgo: 21, low: 57, high: 120 },
  { daysAgo: 20, low: 54, high: 147 },
  { daysAgo: 19, low: 53, high: 140 },
  { daysAgo: 18, low: 52, high: 119 },
  { daysAgo: 17, low: 49, high: 143 },
  { daysAgo: 16, low: 50, high: 144 },
  { daysAgo: 15, low: 52, high: 119 },
  { daysAgo: 14, low: 52, high: 139 },
  { daysAgo: 13, low: 55, high: 147 },
  { daysAgo: 12, low: 57, high: 148, workout: "Outdoor cycling" },
  { daysAgo: 11, low: 55, high: 135 },
  { daysAgo: 10, low: 54, high: 143, workout: "Pool swim" },
  { daysAgo: 9, low: 53, high: 123 },
  { daysAgo: 8, low: 50, high: 136, workout: "Strength training" },
  { daysAgo: 7, low: 50, high: 151 },
  { daysAgo: 6, low: 52, high: 154, workout: "Outdoor run" },
  { daysAgo: 5, low: 51, high: 126 },
  { daysAgo: 4, low: 54, high: 139, workout: "Pool swim" },
  { daysAgo: 3, low: 57, high: 131 },
  { daysAgo: 2, low: 55, high: 151, workout: "Outdoor cycling" },
  { daysAgo: 1, low: 55, high: 138, workout: "Strength training" },
  { daysAgo: 0, low: 54, high: 142, workout: "Outdoor run" },
];

const today = heartRateData.map(({ time, low, high, workout }, index) => ({
  time,
  // Center each bar on the minutes-since-midnight axis. The tooltip uses the original start time.
  label: (index + 0.5) * 15,
  range: [low, high],
  opacity: workout ? 1 : 0.65,
}));

const daily = dailyReadings.map(({ daysAgo, low, high }) => ({
  label: daysAgo,
  range: [low, high],
  // The run six days ago is the highest workout reading in both the 7D and 30D views.
  opacity: daysAgo === 6 ? 1 : 0.65,
}));

// Update these summaries when changing the sample readings. The overall high can exceed the workout peak.
export const heartRatePeriods = {
  1: { data: today, low: 54, high: 142, peak: 142, workout: "Outdoor run" },
  7: { data: daily.slice(-7), low: 51, high: 154, peak: 154, workout: "Outdoor run" },
  30: { data: daily, low: 49, high: 161, peak: 154, workout: "Outdoor run" },
};
