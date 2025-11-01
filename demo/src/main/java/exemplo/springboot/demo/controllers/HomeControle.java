package exemplo.springboot.demo.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeControle {

    @GetMapping("/")
    public String redirecionarParaMenu() {
        return "redirect:/log.html";
    }
}
