import java.io.IOException;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.io.LongWritable;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

/**
 * MapReduce Job 1: Calculate the average wind speed and maximum temperature
 * for each district per financial quarter over the past decade (2014-2024).
 *
 * Financial Quarters: Q1: Jan-Mar, Q2: Apr-Jun, Q3: Jul-Sep, Q4: Oct-Dec
 *
 * Input: weatherData.csv joined with locationData.csv
 * Output: District | Quarter | AvgWindSpeed | MaxTemperature
 */
public class QuarterlyWeatherAnalysis {

    /**
     * Mapper: Reads each weather record and emits (district_quarter, wind_speed|max_temp)
     */
    public static class WeatherMapper extends Mapper<LongWritable, Text, Text, Text> {

        // Location mapping: location_id -> city_name
        private static final String[] DISTRICT_NAMES = {
            "Colombo", "Gampaha", "Kalutara", "Kandy", "Matale",
            "Nuwara Eliya", "Galle", "Matara", "Hambantota", "Jaffna",
            "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu", "Batticaloa",
            "Ampara", "Trincomalee", "Kurunegala", "Puttalam", "Anuradhapura",
            "Polonnaruwa", "Badulla", "Moneragala", "Ratnapura", "Kegalle",
            "Welimada", "Bandarawela"
        };

        @Override
        protected void map(LongWritable key, Text value, Context context)
                throws IOException, InterruptedException {
            String line = value.toString();

            // Skip header row
            if (line.startsWith("location_id,date")) {
                return;
            }

            String[] fields = line.split(",");
            if (fields.length < 15) return;

            try {
                int locationId = Integer.parseInt(fields[0].trim());
                String dateStr = fields[1].trim(); // Format: M/D/YYYY
                double maxTemp = Double.parseDouble(fields[3].trim());   // temperature_2m_max
                double windSpeed = Double.parseDouble(fields[14].trim()); // wind_speed_10m_max

                // Parse date to extract month and year
                String[] dateParts = dateStr.split("/");
                int month = Integer.parseInt(dateParts[0]);
                int year = Integer.parseInt(dateParts[2]);

                // Filter for past decade (2014-2024)
                if (year < 2014 || year > 2024) return;

                // Determine financial quarter
                String quarter;
                if (month >= 1 && month <= 3) {
                    quarter = "Q1(Jan-Mar)";
                } else if (month >= 4 && month <= 6) {
                    quarter = "Q2(Apr-Jun)";
                } else if (month >= 7 && month <= 9) {
                    quarter = "Q3(Jul-Sep)";
                } else {
                    quarter = "Q4(Oct-Dec)";
                }

                // Get district name
                String districtName = (locationId >= 0 && locationId < DISTRICT_NAMES.length)
                    ? DISTRICT_NAMES[locationId] : "Unknown";

                // Emit: key = "district|quarter", value = "windSpeed|maxTemp"
                String outputKey = districtName + "|" + quarter;
                String outputValue = windSpeed + "|" + maxTemp;

                context.write(new Text(outputKey), new Text(outputValue));

            } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
                // Skip malformed records
            }
        }
    }

    /**
     * Reducer: Computes average wind speed and maximum temperature for each district-quarter
     */
    public static class WeatherReducer extends Reducer<Text, Text, Text, Text> {

        @Override
        protected void reduce(Text key, Iterable<Text> values, Context context)
                throws IOException, InterruptedException {
            double totalWindSpeed = 0;
            double maxTemperature = Double.MIN_VALUE;
            int count = 0;

            for (Text val : values) {
                String[] parts = val.toString().split("\\|");
                double windSpeed = Double.parseDouble(parts[0]);
                double maxTemp = Double.parseDouble(parts[1]);

                totalWindSpeed += windSpeed;
                if (maxTemp > maxTemperature) {
                    maxTemperature = maxTemp;
                }
                count++;
            }

            double avgWindSpeed = totalWindSpeed / count;

            // Format output
            String result = String.format("Avg Wind Speed: %.2f km/h | Max Temperature: %.1f°C | Days: %d",
                    avgWindSpeed, maxTemperature, count);

            context.write(key, new Text(result));
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "Quarterly Weather Analysis - Wind Speed & Max Temperature");
        job.setJarByClass(QuarterlyWeatherAnalysis.class);
        job.setMapperClass(WeatherMapper.class);
        job.setReducerClass(WeatherReducer.class);
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(Text.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
