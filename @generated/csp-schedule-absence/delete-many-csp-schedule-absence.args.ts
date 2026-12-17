import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleAbsenceArgs {

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;
}
