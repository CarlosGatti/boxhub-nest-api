import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspInmateOrderByWithRelationInput } from '../csp-inmate/csp-inmate-order-by-with-relation.input';
import { CspHousingCellOrderByWithRelationInput } from '../csp-housing-cell/csp-housing-cell-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingAssignmentOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    cellId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    startedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    endedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    verifiedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    verifiedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspInmateOrderByWithRelationInput, {nullable:true})
    inmate?: CspInmateOrderByWithRelationInput;

    @Field(() => CspHousingCellOrderByWithRelationInput, {nullable:true})
    cell?: CspHousingCellOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    verifiedBy?: UserOrderByWithRelationInput;
}
