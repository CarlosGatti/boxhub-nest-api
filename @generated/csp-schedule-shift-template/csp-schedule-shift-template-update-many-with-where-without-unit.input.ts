import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateScalarWhereInput } from './csp-schedule-shift-template-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateUpdateManyMutationInput } from './csp-schedule-shift-template-update-many-mutation.input';

@InputType()
export class CspScheduleShiftTemplateUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspScheduleShiftTemplateScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateScalarWhereInput)
    where!: CspScheduleShiftTemplateScalarWhereInput;

    @Field(() => CspScheduleShiftTemplateUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateManyMutationInput)
    data!: CspScheduleShiftTemplateUpdateManyMutationInput;
}
