import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceCreateManyInput } from './csp-schedule-absence-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleAbsenceArgs {

    @Field(() => [CspScheduleAbsenceCreateManyInput], {nullable:false})
    @Type(() => CspScheduleAbsenceCreateManyInput)
    data!: Array<CspScheduleAbsenceCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
