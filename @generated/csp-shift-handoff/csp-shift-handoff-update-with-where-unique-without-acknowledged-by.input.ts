import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffUpdateWithoutAcknowledgedByInput } from './csp-shift-handoff-update-without-acknowledged-by.input';

@InputType()
export class CspShiftHandoffUpdateWithWhereUniqueWithoutAcknowledgedByInput {

    @Field(() => CspShiftHandoffWhereUniqueInput, {nullable:false})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    where!: Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>;

    @Field(() => CspShiftHandoffUpdateWithoutAcknowledgedByInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateWithoutAcknowledgedByInput)
    data!: CspShiftHandoffUpdateWithoutAcknowledgedByInput;
}
