import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateUpdateManyMutationInput } from './csp-schedule-shift-template-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';

@ArgsType()
export class UpdateManyCspScheduleShiftTemplateArgs {

    @Field(() => CspScheduleShiftTemplateUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateManyMutationInput)
    data!: CspScheduleShiftTemplateUpdateManyMutationInput;

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;
}
