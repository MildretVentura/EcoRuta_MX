#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_register_and_get_experience() {
    let env = Env::default();
    let contract_id = env.register(EcoRegistry, ());
    let client = EcoRegistryClient::new(&env, &contract_id);

    assert_eq!(client.get_count(), 0);

    let creator = Address::generate(&env);
    client.register_experience(
        &String::from_str(&env, "Sendero Tepoztlán"),
        &String::from_str(&env, "Caminata guiada"),
        &10, // co2_saved
        &String::from_str(&env, "Impacto alto"),
        &creator,
    );

    assert_eq!(client.get_count(), 1);

    let exp = client.get_experience(&0).unwrap();
    assert_eq!(exp.name, String::from_str(&env, "Sendero Tepoztlán"));
    assert_eq!(exp.description, String::from_str(&env, "Caminata guiada"));
    assert_eq!(exp.co2_saved, 10);
    assert_eq!(exp.social_impact, String::from_str(&env, "Impacto alto"));
}
