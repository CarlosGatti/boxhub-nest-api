import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementUpdateManyMutationInput } from './csp-schedule-replacement-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleReplacementWhereInput } from './csp-schedule-replacement-where.input';

@ArgsType()
export class UpdateManyCspScheduleReplacementArgs {

    @Field(() => CspScheduleReplacementUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleReplacementUpdateManyMutationInput)
    data!: CspScheduleReplacementUpdateManyMutationInput;

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    @Type(() => CspScheduleReplacementWhereInput)
    where?: CspScheduleReplacementWhereInput;
}
