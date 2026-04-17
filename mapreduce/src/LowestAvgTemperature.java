import java.io.IOException;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.io.DoubleWritable;
import org.apache.hadoop.io.LongWritable;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

/**
 * MapReduce Job 2: Find the district and year with the lowest average 
 * temperature_2m_mean recorded in the full dataset (2010-2024).
 *
 * Input: weatherData.csv
 * Output: District | Year | Lowest Average Temperature
 */
public class LowestAvgTemperature {

    // Location mapping: location_id -> city_name
    private static final String[] DISTRICT_NAMES = {
        "Colombo", "Gampaha", "Kalutara", "Kandy", "Matale",
        "Nuwara Eliya", "Galle", "Matara", "Hambantota", "Jaffna",
        "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu", "Batticaloa",
        "Ampara", "Trincomalee", "Kurunegala", "Puttalam", "Anuradhapura",
        "Polonnaruwa", "Badulla", "Moneragala", "Ratnapura", "Kegalle",
        "Welimada", "Bandarawela"
    };

    /**
     * Mapper: Emits (district|year, temperature_2m_mean) for each record
     */
    public static class TempMapper extends Mapper<LongWritable, Text, Text, DoubleWritable> {

        @Override
        protected void map(LongWritable key, Text value, Context context)
                throws IOException, InterruptedException {
            String line = value.toString();

            // Skip header
            if (line.startsWith("location_id,date")) {
                return;
            }

            String[] fields = line.split(",");
            if (fields.length < 6) return;

            try {
                int locationId = Integer.parseInt(fields[0].trim());
                String dateStr = fields[1].trim();
                double meanTemp = Double.parseDouble(fields[5].trim()); // temperature_2m_mean

                // Extract year
                String[] dateParts = dateStr.split("/");
                int year = Integer.parseInt(dateParts[2]);

                String districtName = (locationId >= 0 && locationId < DISTRICT_NAMES.length)
                    ? DISTRICT_NAMES[locationId] : "Unknown";

                String outputKey = districtName + "|" + year;
                context.write(new Text(outputKey), new DoubleWritable(meanTemp));

            } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
                // Skip malformed records
            }
        }
    }

    /**
     * Reducer: Calculates average temperature_2m_mean for each district-year combination
     */
    public static class TempReducer extends Reducer<Text, DoubleWritable, Text, Text> {

        private String minKey = "";
        private double minAvgTemp = Double.MAX_VALUE;

        @Override
        protected void reduce(Text key, Iterable<DoubleWritable> values, Context context)
                throws IOException, InterruptedException {
            double totalTemp = 0;
            int count = 0;

            for (DoubleWritable val : values) {
                totalTemp += val.get();
                count++;
            }

            double avgTemp = totalTemp / count;

            // Track the minimum
            if (avgTemp < minAvgTemp) {
                minAvgTemp = avgTemp;
                minKey = key.toString();
            }

            // Write all district-year averages
            String result = String.format("Average temperature_2m_mean: %.2f°C (from %d days)", avgTemp, count);
            context.write(key, new Text(result));
        }

        @Override
        protected void cleanup(Context context) throws IOException, InterruptedException {
            // Write the overall minimum at the end
            String[] parts = minKey.split("\\|");
            if (parts.length == 2) {
                String summary = String.format(
                    "\n=== LOWEST AVERAGE TEMPERATURE ===\n%s in %s had the lowest average temperature of %.2f°C",
                    parts[0], parts[1], minAvgTemp
                );
                context.write(new Text("RESULT"), new Text(summary));
            }
        }
    }

    public static void main(String[] args) throws Exception {
        Configuration conf = new Configuration();
        Job job = Job.getInstance(conf, "Lowest Average Temperature by District and Year");
        job.setJarByClass(LowestAvgTemperature.class);
        job.setMapperClass(TempMapper.class);
        job.setReducerClass(TempReducer.class);
        job.setMapOutputKeyClass(Text.class);
        job.setMapOutputValueClass(DoubleWritable.class);
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(Text.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}
