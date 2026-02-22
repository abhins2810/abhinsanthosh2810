import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class SetupImages {
    public static void main(String[] args) {
        // Base directory for frontend images
        String baseDir = "c:/portfolio_project/frontend/images";
        
        // Folders to create based on your index.html links
        String[] folders = {"portfolio", "saaaecom", "saaafresh"};

        try {
            for (String folder : folders) {
                Path folderPath = Paths.get(baseDir, folder);
                Files.createDirectories(folderPath);
                System.out.println("Checked folder: " + folderPath);

                for (int i = 1; i <= 5; i++) { // Creates img1.jpg to img5.jpg
                    Path filePath = folderPath.resolve("img" + i + ".jpg");
                    if (!Files.exists(filePath)) {
                        try (FileOutputStream fos = new FileOutputStream(filePath.toFile())) {
                            fos.write("Placeholder".getBytes()); // Creates a dummy file
                        }
                        System.out.println("Created placeholder: " + filePath);
                    }
                }
            }
            System.out.println("Setup complete. You can now replace the placeholder files in 'frontend/images' with your actual photos.");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}