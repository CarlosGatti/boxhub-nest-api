import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateWithoutAcknowledgedByInput } from './csp-shift-handoff-create-without-acknowledged-by.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput } from './csp-shift-handoff-create-or-connect-without-acknowledged-by.input';
import { CspShiftHandoffCreateManyAcknowledgedByInputEnvelope } from './csp-shift-handoff-create-many-acknowledged-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';

@InputType()
export class CspShiftHandoffUncheckedCreateNestedManyWithoutAcknowledgedByInput {

    @Field(() => [CspShiftHandoffCreateWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateWithoutAcknowledgedByInput)
    create?: Array<CspShiftHandoffCreateWithoutAcknowledgedByInput>;

    @Field(() => [CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput)
    connectOrCreate?: Array<CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput>;

    @Field(() => CspShiftHandoffCreateManyAcknowledgedByInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffCreateManyAcknowledgedByInputEnvelope)
    createMany?: CspShiftHandoffCreateManyAcknowledgedByInputEnvelope;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;
}
