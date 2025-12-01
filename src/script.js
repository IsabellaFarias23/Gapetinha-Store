const ajuda = document.querySelector(".ajuda");
const favoritos = document.querySelector(".favoritos");
const sacola = document.querySelector(".sacola");
const entrar = document.querySelector(".entrar");

ajuda.addEventListener("mouseenter", ()=> {
    ajuda.classList.add("span-ajuda");
    
    ajuda.addEventListener("mouseleave", ()=> {
        ajuda.classList.remove("span-ajuda");
    })
});

favoritos.addEventListener("mouseenter", ()=> {
    favoritos.classList.add("span-favoritos");

    favoritos.addEventListener("mouseleave", ()=> {
        favoritos.classList.remove("span-favoritos");
    })
});

sacola.addEventListener("mouseenter", ()=> {
    sacola.classList.add("span-sacola");

    sacola.addEventListener("mouseleave", ()=> {
        sacola.classList.remove("span-sacola");
    })
});

entrar.addEventListener("mouseenter", ()=> {
    entrar.classList.add("span-entrar");

    entrar.addEventListener("mouseleave", ()=> {
        entrar.classList.remove("span-entrar");
    })
});

//Header fixo ao descer a página
const header = document.querySelector("header");
const headerOffSet = header.offsetTop;

window.addEventListener("scroll", () => {
    if (window.pageYOffset >= headerOffSet) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});


//Avisos sobre entrega, frete e parcelamento
const saibaMaisReceba = document.querySelector(".receba");
const saibaMaisFrete = document.querySelector(".frete");
const saibaMaisParcela = document.querySelector(".parcela");

const containerReceba = document.querySelector(".container-receba");
const containerFrete = document.querySelector(".container-frete");
const containerParcela = document.querySelector(".container-juros");

const btnEntendi = containerReceba.querySelector(".btn-entendi");
const btnEntendi_2 = containerFrete.querySelector(".btn-entendi");
const btnEntendi_3 = containerParcela.querySelector(".btn-entendi");

saibaMaisReceba.addEventListener("click", ()=> {
    containerReceba.classList.add("ativo");

    containerReceba.addEventListener("click", ()=> {
        containerReceba.classList.remove("ativo");
    })

    btnEntendi.addEventListener("click", ()=> {
        containerReceba.classList.remove("ativo");
    })
});

saibaMaisFrete.addEventListener("click", ()=> {
    containerFrete.classList.add("ativo-2");

    containerFrete.addEventListener("click", ()=> {
        containerFrete.classList.remove("ativo-2");
    })

    btnEntendi_2.addEventListener("click", ()=> {
        containerFrete.classList.remove("ativo-2");
    })
});

saibaMaisParcela.addEventListener("click", ()=> {
    containerParcela.classList.add("ativo-3");

    containerParcela.addEventListener("click", ()=> {
        containerParcela.classList.remove("ativo-3");
    })

    btnEntendi_3.addEventListener("click", ()=> {
        containerParcela.classList.remove("ativo-3");
    })
});

//Efeito Carousel Ofertas
const img = document.querySelectorAll("#imgs img");
const imgs = document.getElementById("imgs");

const leftBtn = document.getElementById("left");
const rightBtn = document.getElementById("right");

let idx = 1;
const imgWidth = 1600;
const totalImages = img.length;

function changeImage(){
    imgs.style.transition = `transform 0.5s ease-in-out`;
    imgs.style.transform = `translateX(${-idx * imgWidth}px)`;

    imgs.addEventListener("transitionend", ()=> {
        if(idx === totalImages - 1){
            imgs.style.transition = "none";
            idx = 1;
            imgs.style.transform = `translateX(${-idx * imgWidth}px)`;
        }
        if(idx === 0){
            imgs.style.transition = "none";
            idx = totalImages - 2;
            imgs.style.transform = `translateX(${-idx * imgWidth}px)`;
        }
    });
}

leftBtn.addEventListener("click", ()=> {
    idx--;
    changeImage();
})

rightBtn.addEventListener("click", ()=> {
    idx++;
    changeImage();
})

window.addEventListener("load", ()=> {
    imgs.style.transition = "none";
    imgs.style.transform = `translateX(${-idx * imgWidth}px)`;
})

//Efeito carousel produtos kit basico
const kitbasico = document.getElementById("kit-basico");
const contKitBasico = document.querySelectorAll(".container-kit-basico");

const leftBtn_2 = document.querySelector("#left-2");
const rightBtn_2 = document.querySelector("#right-2");

let idx_2 = 1;
const contWidth = 1400;
const totalContainer = contKitBasico.length;

function changeContainer(){
    kitbasico.style.transition = `transform 0.5s ease-in-out`;
    kitbasico.style.transform = `translateX(${-idx_2 * contWidth}px)`;

    kitbasico.addEventListener("transitionend", ()=> {
        if(idx_2 === totalContainer - 1){
            kitbasico.style.transition = `none`;
            idx_2 = 1;
            kitbasico.style.transform = `translateX(${-idx_2 * contWidth}px)`;
        }
        if(idx_2 === 0){
            kitbasico.style.transition = `none`;
            idx_2 = totalContainer - 2;
            kitbasico.style.transform = `translateX(${-idx_2 * contWidth}px)`;
        }
    });
}

leftBtn_2.addEventListener("click", ()=> {
    idx_2--;
    changeContainer();
})

rightBtn_2.addEventListener("click", ()=> {
    idx_2++;
    changeContainer();
})

window.addEventListener("load", ()=> {
    kitbasico.style.transition = "none";
    kitbasico.style.transform = `translateX(${-idx_2 * contWidth}px)`;
})

//Efeito carousel produtos que seu pet vai amar
const vaiAmar = document.querySelector("#vai-amar");
const containerVaiAmar = document.querySelectorAll(".container-vai-amar");

const leftBtn_3 = document.querySelector("#left-3");
const rightBtn_3 = document.querySelector("#right-3");

let idx_3 = 1;
const containerWidth = 1400;
const totalContainer_2 = containerVaiAmar.length;

function changeContainer_2(){
    vaiAmar.style.transition = `transform 0.5s ease-in-out`;
    vaiAmar.style.transform = `translateX(${-idx_3 * containerWidth}px)`;

    vaiAmar.addEventListener("transitionend", ()=> {
        if(idx_3 === totalContainer_2 - 1){
            vaiAmar.style.transition = `none`;
            idx_3 = 1;
            vaiAmar.style.transform = `translateX(${-idx_3 * containerWidth}px)`;
        }

        if(idx_3 === 0){
            vaiAmar.style.transition = `none`;
            idx_3 = totalContainer_2 - 2;
            vaiAmar.style.transform = `translateX(${-idx_3 * containerWidth}px)`;
        }
    });
}

leftBtn_3.addEventListener("click", ()=> {
    idx_3--;
    changeContainer_2();
})

rightBtn_3.addEventListener("click", ()=> {
    idx_3++;
    changeContainer_2();
})

window.addEventListener("load", ()=> {
    vaiAmar.style.transition = `none`;
    vaiAmar.style.transform = `translateX(${-idx_3 * containerWidth}px)`;
})

//Efeito carousel Marcas em Estoque
const marcasEstoque = document.querySelector("#marcasEstoque");
const containerMarcasEstoque = document.querySelectorAll(".container-marcas-estoque");

const leftBtn_4 = document.querySelector("#left-4");
const rightBtn_4 = document.querySelector("#right-4");

let idx_4 = 1;
const containerWidth_2 = 1400;
const totalContainer_4 = containerMarcasEstoque.length;

function changeContainer_4(){
    marcasEstoque.style.transition = `transform 0.5s ease-in-out`;
    marcasEstoque.style.transform = `translateX(${-idx_4 * containerWidth_2}px)`;

    marcasEstoque.addEventListener("transitionend", ()=> {
        if(idx_4 === totalContainer_4 - 1){
            marcasEstoque.style.transition = `none`;
            idx_4 = 1;
            marcasEstoque.style.transform = `translateX(${-idx_4 * containerWidth_2}px)`;
        }

        if(idx_4 === 0){
            marcasEstoque.style.transition = `none`;
            idx_4 = totalContainer_4 - 2;
            marcasEstoque.style.transform = `translateX(${-idx_4 * containerWidth_2}px)`;
        }
    });
}

leftBtn_4.addEventListener("click", ()=> {
    idx_4--;
    changeContainer_4();
})

rightBtn_4.addEventListener("click", ()=> {
    idx_4++;
    changeContainer_4();
})

window.addEventListener("load", ()=> {
    marcasEstoque.style.transition = `none`;
    marcasEstoque.style.transform = `translateX(${-idx_4 * containerWidth_2}px)`;
})

