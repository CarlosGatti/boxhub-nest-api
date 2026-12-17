import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleEmployeeUnitIdEmployeeNumberCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    employeeNumber!: string;
}
