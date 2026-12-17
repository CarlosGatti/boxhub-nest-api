import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleEmployeeCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    unitId?: true;

    @Field(() => Boolean, {nullable:true})
    employeeNumber?: true;

    @Field(() => Boolean, {nullable:true})
    badgeId?: true;

    @Field(() => Boolean, {nullable:true})
    positionCode?: true;

    @Field(() => Boolean, {nullable:true})
    displayName?: true;

    @Field(() => Boolean, {nullable:true})
    teamId?: true;

    @Field(() => Boolean, {nullable:true})
    active?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
