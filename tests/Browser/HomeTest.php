<?php

namespace Tests\Browser;

use Laravel\Dusk\Browser;
use Tests\DuskTestCase;

class HomeTest extends DuskTestCase
{
    public function test_muestra_el_formulario_de_login(): void
    {
        $this->browse(function (Browser $browser): void {
            $browser->visit('/login')
                ->waitForText('Sign in');
        });
    }
}
