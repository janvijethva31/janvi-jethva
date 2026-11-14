<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep site-wide pointer effects in the root layout and gate them by fine-pointer and reduced-motion preferences, so touch and accessibility settings remain usable.
- Send contact-form messages directly through the EmailJS browser SDK; use only the supplied public identifiers and map common template field names for compatibility.
