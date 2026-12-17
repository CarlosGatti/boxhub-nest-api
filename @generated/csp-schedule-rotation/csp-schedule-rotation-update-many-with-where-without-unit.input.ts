import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRotationScalarWhereInput } from './csp-schedule-rotation-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationUpdateManyMutationInput } from './csp-schedule-rotation-update-many-mutation.input';

@InputType()
export class CspScheduleRotationUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspScheduleRotationScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleRotationScalarWhereInput)
    where!: CspScheduleRotationScalarWhereInput;

    @Field(() => CspScheduleRotationUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleRotationUpdateManyMutationInput)
    data!: CspScheduleRotationUpdateManyMutationInput;
}
