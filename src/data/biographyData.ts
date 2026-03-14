import type { TimeLineEvent, Achievement, GalleryImage, Person } from "../types/types";

export const person: Person = {
    name: "Daniel Almanza",
    description: "Estudiante de Tecnico profesional en desarrollo de software. Apasionado por la tecnologia y el desarrollo de software, con habilidades en JavaScript, React, Node.js y bases de datos. Busco oportunidades para aplicar mis conocimientos y crecer profesionalmente en el campo del desarrollo de software."
}

export const timeline: TimeLineEvent[] = [
    { year: 1999, event: "Nacimiento" },
    { year: 2017, event: "Graduación de la escuela secundaria" },
    {year: 2018, event: "Inicio de estudios en Musica, EDA" },
    { year: 2019, event: "Inicio de estudios Fisica pura, Universidad del Atlantico" },
    { year: 2021, event: "Cambio de carrera a Tecnico en desarrollo de software, SENA" },
    { year: 2023, event: "Graduación de Tecnico en desarrollo de software, SENA"    },
    { year: 2025, event: "Inicio de estudios en desarrollo de software, CUC" },
    { year: 2026, event: "Primer proyecto de desarrollo web con React y Bootstrap" },
]

export const achievements: Achievement[] = [
    { title: "Graduación de la escuela secundaria", description: "Completé mis estudios de educación secundaria con éxito, obteniendo mi diploma y preparándome para futuros desafíos académicos." },
    { title: "Cambio de carrera a desarrollo de software", description: "Decidí cambiar mi enfoque académico hacia el desarrollo de software, lo que me permitió adquirir nuevas habilidades y conocimientos en el campo de la tecnología." },
    { title: "Primer proyecto de desarrollo de software", description: "Lancé mi primer proyecto de desarrollo de software, aplicando mis habilidades técnicas para crear una aplicación funcional y obtener experiencia práctica en el campo." },
]

export const galleryImages: GalleryImage[] = [
    { id: 1, url: "https://scontent.fbaq2-2.fna.fbcdn.net/v/t39.30808-6/504382417_23983574887928505_1555423079295190374_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeH_vyJ_ViIR8CrSKnJxVCkCkb6ARFxnd3aRvoBEXGd3duyEfWquwKRZMh6AOj7Epi1GgcZFdXKoC4h0WExwwzmC&_nc_ohc=59bfseafLfQQ7kNvwGHksyi&_nc_oc=Adncg_GoqghzEHjY6qZEra01nVcSOG7r3ztEwIMjYTWHBTXO_-PTFB50UHRkB-Zry-8&_nc_zt=23&_nc_ht=scontent.fbaq2-2.fna&_nc_gid=uUlOvlAZV1cTL3VyKPSPXg&_nc_ss=8&oh=00_AfyW3TlMOe507LjI25bE1enn1eoSi6V0Y8C7UCnzHVJuOQ&oe=69BB9F8A", alt: "Imagen 1" },
    { id: 2, url: "https://scontent.fbaq2-2.fna.fbcdn.net/v/t39.30808-6/499914411_23886336604319001_763547276899236488_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=53a332&_nc_eui2=AeEu5vr8-UnDlNbyM2Eye8gWh94J7WVbaGaH3gntZVtoZtd2QbuEwo3LVFILip5llAugMZH_qdn27QYPqaylNFTY&_nc_ohc=kUqPkamGhLYQ7kNvwE0XUEQ&_nc_oc=Adnodmpf4dMZRNKrtnjtjN9pF9v-NkDg2M0AEkI6rSTR_2RrZz8vdf37toXeNom5HBs&_nc_zt=23&_nc_ht=scontent.fbaq2-2.fna&_nc_gid=rFsOP0boXrSn5_FSvqD6Nw&_nc_ss=8&oh=00_Afyk--ZDWI9qnhosFlLf_WvSphJ58wWz8AKACCH743Knzw&oe=69BBB112", alt: "Imagen 2" },
    { id: 3, url: "https://scontent.fbaq2-2.fna.fbcdn.net/v/t39.30808-6/599601095_25644835251802452_6305214232336546111_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeF3xtGjc4KrMU4U1ikXxasYiz0mxpTtg_CLPSbGlO2D8NQykY0mqtMtJHGa2l9o0RkggfR7aqLAp6qad0CM9MT8&_nc_ohc=Ht0O-P6Kl4sQ7kNvwHlbQwu&_nc_oc=AdnMVVHgOstPG9vbJ2-5NFqqloTuVVE6w_CgNhFDaI1JNn1FGXalxIOvNvtKNCyHCcg&_nc_zt=23&_nc_ht=scontent.fbaq2-2.fna&_nc_gid=FfuYrqjip3nBkbRVdTYN8g&_nc_ss=8&oh=00_AfyTuyr1joZrLWTunPpSUzY-Nqhqd3M8HeZuHfKj4dvB8A&oe=69BBB550    ", alt: "Imagen 3" },
    { id: 4, url: "https://scontent.fbaq2-2.fna.fbcdn.net/v/t51.82787-15/610960795_18556445782015935_2683211369851438178_n.jpg?stp=dst-jpegr_tt6&_nc_cat=104&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeG1SX8l5bP80T1S7Z2SBbm9bAdiU_0u9BtsB2JT_S70G8vaQGZSRlFw__Nu8PAeD0dL9VTc-VFo0MtaToX-A8zB&_nc_ohc=vLwWbqPaqoAQ7kNvwETk0ca&_nc_oc=AdnjyZiy8M5f6C8K52pITcVn4u5V6zi_cgxwpbaI8QV7d0ShJIQRxwq57sHGOhRM9zc&_nc_zt=23&se=-1&_nc_ht=scontent.fbaq2-2.fna&_nc_gid=DwjW4i0MixI--MWvzmEr0Q&_nc_ss=8&oh=00_AfzyHfybPakrENVpte0TVEWqx7UtTSuAC_VRt9DxWGqd0A&oe=69BBAA35", alt: "Imagen 4" },
    { id: 5, url: "https://scontent.fbaq2-2.fna.fbcdn.net/v/t51.82787-15/633283628_18566832361015935_38597259495862663_n.jpg?stp=dst-jpegr_tt6&_nc_cat=103&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGJTrJnaPm8f8SjiamoSZtEknvwao4EQkGSe_BqjgRCQeKDfgfyGdISpsPJSSr-bLz_MNP1ECSA_Hur8XTniozp&_nc_ohc=gIwBF_6WNb0Q7kNvwE3mD3p&_nc_oc=AdkhH8AVzkLeFYEeJUxhwUgtOJLGoNm_8GBYuyWAcslXw-eRkd8ZHp6ET2lzY577y8Q&_nc_zt=23&se=-1&_nc_ht=scontent.fbaq2-2.fna&_nc_gid=vTeD-xnFlI_mKWEoGKiyDQ&_nc_ss=8&oh=00_Afye623jiPkerWLIJUdsaSlqzCUGQlHLc-Fm_lVSgzTVZw&oe=69BBBCDB", alt: "Imagen 5" },
]
