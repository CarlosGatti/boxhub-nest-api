import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateManyUnitInput } from './csp-schedule-employee-create-many-unit.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleEmployeeCreateManyUnitInputEnvelope {

    @Field(() => [CspScheduleEmployeeCreateManyUnitInput], {nullable:false})
    @Type(() => CspScheduleEmployeeCreateManyUnitInput)
    data!: Array<CspScheduleEmployeeCreateManyUnitInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
