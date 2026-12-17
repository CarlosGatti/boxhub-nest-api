import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleEmployeeCreateManyTeamInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    employeeNumber!: string;

    @Field(() => String, {nullable:true})
    badgeId?: string;

    @Field(() => String, {nullable:true})
    positionCode?: string;

    @Field(() => String, {nullable:false})
    displayName!: string;

    @Field(() => Boolean, {nullable:true})
    active?: boolean;
}
