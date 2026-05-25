/// <reference types="astro/client" />

declare namespace App {
    interface Locals {
        route?: import('./lib/router').Route;
    }
}
