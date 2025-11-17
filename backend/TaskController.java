@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*") // Allows your HTML to talk to Java
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    // Save a new task
    @PostMapping("/add")
    public Task addTask(@RequestBody Task task) {
        return taskRepository.save(task);
    }

    // Get all tasks for a user
    @GetMapping("/{username}")
    public List<Task> getUserTasks(@PathVariable String username) {
        return taskRepository.findByUsername(username);
    }
}