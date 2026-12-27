import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspInmateOrderByWithRelationInput } from '../csp-inmate/csp-inmate-order-by-with-relation.input';

@InputType()
export class CspInmateTemporaryStatusOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    statusKind?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    endedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspInmateOrderByWithRelationInput, {nullable:true})
    inmate?: CspInmateOrderByWithRelationInput;
}
