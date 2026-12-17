import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateManyMutationInput } from './csp-schedule-unit-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@ArgsType()
export class UpdateManyCspScheduleUnitArgs {

    @Field(() => CspScheduleUnitUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateManyMutationInput)
    data!: CspScheduleUnitUpdateManyMutationInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
