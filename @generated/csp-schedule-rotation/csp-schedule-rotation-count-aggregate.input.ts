import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleRotationCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    unitId?: true;

    @Field(() => Boolean, {nullable:true})
    teamId?: true;

    @Field(() => Boolean, {nullable:true})
    label?: true;

    @Field(() => Boolean, {nullable:true})
    anchorDate?: true;

    @Field(() => Boolean, {nullable:true})
    pattern?: true;

    @Field(() => Boolean, {nullable:true})
    effectiveFrom?: true;

    @Field(() => Boolean, {nullable:true})
    effectiveTo?: true;

    @Field(() => Boolean, {nullable:true})
    version?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
