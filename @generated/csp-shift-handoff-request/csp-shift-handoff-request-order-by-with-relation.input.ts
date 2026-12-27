import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspShiftHandoffOrderByWithRelationInput } from '../csp-shift-handoff/csp-shift-handoff-order-by-with-relation.input';
import { CspDeescalationRequestOrderByWithRelationInput } from '../csp-deescalation-request/csp-deescalation-request-order-by-with-relation.input';

@InputType()
export class CspShiftHandoffRequestOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    handoffId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestId?: keyof typeof SortOrder;

    @Field(() => CspShiftHandoffOrderByWithRelationInput, {nullable:true})
    handoff?: CspShiftHandoffOrderByWithRelationInput;

    @Field(() => CspDeescalationRequestOrderByWithRelationInput, {nullable:true})
    request?: CspDeescalationRequestOrderByWithRelationInput;
}
