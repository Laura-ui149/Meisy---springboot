let menuToggle = document.querySelector('.menuToggle');
let sidebar = document.querySelector('.sidebar');
menuToggle.onclick = function(){
menuToggle.classList.toggle('active');
sidebar.classList.toggle('active');
}

let Menulist = document.querySelectorAll('.Menulist li');
function activeLink(){

Menulist.forEach((item) =>
item.classList.remove('active'));
this.classList.add('active')

}
Menulist.forEach((item)=>
item.addEventListener('click',activeLink));






  const links = document.querySelectorAll('.menu-link');
  const sections = document.querySelectorAll('.section');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault(); // Impede recarregamento

      // Remove .active de todas as seções e itens do menu
      sections.forEach(sec => sec.classList.remove('active'));
      links.forEach(l => l.parentElement.classList.remove('active'));

      // Ativa a seção clicada
      const targetId = link.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add('active');
      }

      // Marca o item do menu como ativo
      link.parentElement.classList.add('active');
    });
  });

  document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll(".section");
  const menuLinks = document.querySelectorAll(".menu-link");

  // Oculta todas as seções e mostra só a home ao carregar
  sections.forEach(section => section.style.display = "none");
  document.getElementById("home").style.display = "block";

  // Ativa troca de seções ao clicar no menu
  menuLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.dataset.target;

      sections.forEach(section => {
        section.style.display = "none";
      });

      const activeSection = document.getElementById(target);
      if (activeSection) {
        activeSection.style.display = "block";
      }

      // Atualiza visual do menu ativo
      menuLinks.forEach(l => l.parentElement.classList.remove("active"));
      this.parentElement.classList.add("active");
    });
  });
});