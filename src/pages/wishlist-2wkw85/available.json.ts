import { wishlist } from '../../data/wishlist';

// The claims service checks this list before accepting a reservation.
export function GET() {
    return Response.json(wishlist.map(item => item.id), {
        headers: { 'Content-Type': 'application/json' },
    });
}
