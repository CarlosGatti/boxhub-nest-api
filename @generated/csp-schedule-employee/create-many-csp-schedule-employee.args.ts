import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleEmployeeCreateManyInput } from './csp-schedule-employee-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleEmployeeArgs {

    @Field(() => [CspScheduleEmployeeCreateManyInput], {nullable:false})
    @Type(() => CspScheduleEmployeeCreateManyInput)
    data!: Array<CspScheduleEmployeeCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
