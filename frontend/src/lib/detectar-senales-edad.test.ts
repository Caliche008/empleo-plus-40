import { describe, it, expect } from 'vitest';
import { detectarSenalesEdad } from './detectar-senales-edad';
describe('señales de edad locales',()=>{it('señala límites explícitos sin inferir ilegalidad',()=>expect(detectarSenalesEdad('Edad máxima: 40 años.')).toEqual(['Edad máxima: 40 años']));it('no confunde años de experiencia con edad',()=>expect(detectarSenalesEdad('Entre 3 y 5 años de experiencia en AWS')).toEqual([]));it('reconoce selección de personas jóvenes',()=>expect(detectarSenalesEdad('Solo jóvenes')).toEqual(['Solo jóvenes']));});
