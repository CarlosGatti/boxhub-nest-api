import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingAssignmentCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    inmateId?: true;

    @Field(() => Boolean, {nullable:true})
    cellId?: true;

    @Field(() => Boolean, {nullable:true})
    startedAt?: true;

    @Field(() => Boolean, {nullable:true})
    endedAt?: true;

    @Field(() => Boolean, {nullable:true})
    verifiedAt?: true;

    @Field(() => Boolean, {nullable:true})
    verifiedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    note?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
