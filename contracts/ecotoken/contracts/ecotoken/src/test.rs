#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_rewards_and_redeem() {
    let env = Env::default();
    let contract_id = env.register(EcoToken, ());
    let client = EcoTokenClient::new(&env, &contract_id);

    // initialize sets total_supply to 0
    client.initialize();
    assert_eq!(client.get_total_supply(), 0);

    // reward a user and check balances
    let user = Address::generate(&env);
    client.reward_user(&user, &100);
    assert_eq!(client.get_balance(&user), 100);
    assert_eq!(client.get_total_supply(), 100);

    // reward again
    client.reward_user(&user, &50);
    assert_eq!(client.get_balance(&user), 150);
    assert_eq!(client.get_total_supply(), 150);

    // redeem 80
    let ok = client.redeem_tokens(&user, &80);
    assert!(ok);
    assert_eq!(client.get_balance(&user), 70);
    assert_eq!(client.get_total_supply(), 70);

    // redeem more than balance -> false, unchanged
    let ok2 = client.redeem_tokens(&user, &1000);
    assert!(!ok2);
    assert_eq!(client.get_balance(&user), 70);
    assert_eq!(client.get_total_supply(), 70);
}
