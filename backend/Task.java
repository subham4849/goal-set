@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String type; // "short" or "long"
    private int durationSeconds;
    private String username; // Links task to user
    
    // Getters and Setters...
}