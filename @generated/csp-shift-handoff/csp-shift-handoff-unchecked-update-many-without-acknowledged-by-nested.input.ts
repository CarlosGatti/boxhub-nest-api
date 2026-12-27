import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateWithoutAcknowledgedByInput } from './csp-shift-handoff-create-without-acknowledged-by.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput } from './csp-shift-handoff-create-or-connect-without-acknowledged-by.input';
import { CspShiftHandoffUpsertWithWhereUniqueWithoutAcknowledgedByInput } from './csp-shift-handoff-upsert-with-where-unique-without-acknowledged-by.input';
import { CspShiftHandoffCreateManyAcknowledgedByInputEnvelope } from './csp-shift-handoff-create-many-acknowledged-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspShiftHandoffWhereUniqueInput } from './csp-shift-handoff-where-unique.input';
import { CspShiftHandoffUpdateWithWhereUniqueWithoutAcknowledgedByInput } from './csp-shift-handoff-update-with-where-unique-without-acknowledged-by.input';
import { CspShiftHandoffUpdateManyWithWhereWithoutAcknowledgedByInput } from './csp-shift-handoff-update-many-with-where-without-acknowledged-by.input';
import { CspShiftHandoffScalarWhereInput } from './csp-shift-handoff-scalar-where.input';

@InputType()
export class CspShiftHandoffUncheckedUpdateManyWithoutAcknowledgedByNestedInput {

    @Field(() => [CspShiftHandoffCreateWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateWithoutAcknowledgedByInput)
    create?: Array<CspShiftHandoffCreateWithoutAcknowledgedByInput>;

    @Field(() => [CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput)
    connectOrCreate?: Array<CspShiftHandoffCreateOrConnectWithoutAcknowledgedByInput>;

    @Field(() => [CspShiftHandoffUpsertWithWhereUniqueWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffUpsertWithWhereUniqueWithoutAcknowledgedByInput)
    upsert?: Array<CspShiftHandoffUpsertWithWhereUniqueWithoutAcknowledgedByInput>;

    @Field(() => CspShiftHandoffCreateManyAcknowledgedByInputEnvelope, {nullable:true})
    @Type(() => CspShiftHandoffCreateManyAcknowledgedByInputEnvelope)
    createMany?: CspShiftHandoffCreateManyAcknowledgedByInputEnvelope;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffWhereUniqueInput], {nullable:true})
    @Type(() => CspShiftHandoffWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspShiftHandoffWhereUniqueInput, 'id'>>;

    @Field(() => [CspShiftHandoffUpdateWithWhereUniqueWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffUpdateWithWhereUniqueWithoutAcknowledgedByInput)
    update?: Array<CspShiftHandoffUpdateWithWhereUniqueWithoutAcknowledgedByInput>;

    @Field(() => [CspShiftHandoffUpdateManyWithWhereWithoutAcknowledgedByInput], {nullable:true})
    @Type(() => CspShiftHandoffUpdateManyWithWhereWithoutAcknowledgedByInput)
    updateMany?: Array<CspShiftHandoffUpdateManyWithWhereWithoutAcknowledgedByInput>;

    @Field(() => [CspShiftHandoffScalarWhereInput], {nullable:true})
    @Type(() => CspShiftHandoffScalarWhereInput)
    deleteMany?: Array<CspShiftHandoffScalarWhereInput>;
}
