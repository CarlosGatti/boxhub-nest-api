import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleEmployeeMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    unitId?: string;

    @Field(() => String, {nullable:true})
    employeeNumber?: string;

    @Field(() => String, {nullable:true})
    badgeId?: string;

    @Field(() => String, {nullable:true})
    positionCode?: string;

    @Field(() => String, {nullable:true})
    displayName?: string;

    @Field(() => String, {nullable:true})
    teamId?: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;
}
