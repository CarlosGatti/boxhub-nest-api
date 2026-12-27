import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspInmateTemporaryStatusCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    inmateId?: true;

    @Field(() => Boolean, {nullable:true})
    statusKind?: true;

    @Field(() => Boolean, {nullable:true})
    effectiveAt?: true;

    @Field(() => Boolean, {nullable:true})
    endedAt?: true;

    @Field(() => Boolean, {nullable:true})
    note?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
