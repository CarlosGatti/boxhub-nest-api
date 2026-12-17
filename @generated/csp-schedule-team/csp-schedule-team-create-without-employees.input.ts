import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnitCreateNestedOneWithoutTeamsInput } from '../csp-schedule-unit/csp-schedule-unit-create-nested-one-without-teams.input';

@InputType()
export class CspScheduleTeamCreateWithoutEmployeesInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => CspScheduleUnitCreateNestedOneWithoutTeamsInput, {nullable:false})
    unit!: CspScheduleUnitCreateNestedOneWithoutTeamsInput;
}
