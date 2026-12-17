import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAbsenceUpdateManyMutationInput } from './csp-schedule-absence-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleAbsenceWhereInput } from './csp-schedule-absence-where.input';

@ArgsType()
export class UpdateManyCspScheduleAbsenceArgs {

    @Field(() => CspScheduleAbsenceUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleAbsenceUpdateManyMutationInput)
    data!: CspScheduleAbsenceUpdateManyMutationInput;

    @Field(() => CspScheduleAbsenceWhereInput, {nullable:true})
    @Type(() => CspScheduleAbsenceWhereInput)
    where?: CspScheduleAbsenceWhereInput;
}
