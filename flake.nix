{
  description = "ShopGood development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = import nixpkgs {
          inherit system;
          config.allowUnfree = true;
        };
      in
      {
        devShells.default = pkgs.mkShell {
          packages = with pkgs; [
            nodejs_22
            nodePackages.npm
            mongodb-tools
            mongosh
            git
            jq
          ];

          shellHook = ''
            export SHOPGOOD_ROOT=$PWD
            export API_PORT=4000
            export WEB_PORT=5173
            echo "ShopGood Nix shell ready"
            echo "Node: $(node -v)"
            echo "npm: $(npm -v)"
            echo "Frontend: http://localhost:$WEB_PORT"
            echo "Backend: http://localhost:$API_PORT"
          '';
        };
      });
}

