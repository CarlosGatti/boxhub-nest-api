import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsAuditEventCreateWithoutActorInput } from './csp-operations-audit-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspOperationsAuditEventCreateOrConnectWithoutActorInput } from './csp-operations-audit-event-create-or-connect-without-actor.input';
import { CspOperationsAuditEventUpsertWithWhereUniqueWithoutActorInput } from './csp-operations-audit-event-upsert-with-where-unique-without-actor.input';
import { CspOperationsAuditEventCreateManyActorInputEnvelope } from './csp-operations-audit-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspOperationsAuditEventWhereUniqueInput } from './csp-operations-audit-event-where-unique.input';
import { CspOperationsAuditEventUpdateWithWhereUniqueWithoutActorInput } from './csp-operations-audit-event-update-with-where-unique-without-actor.input';
import { CspOperationsAuditEventUpdateManyWithWhereWithoutActorInput } from './csp-operations-audit-event-update-many-with-where-without-actor.input';
import { CspOperationsAuditEventScalarWhereInput } from './csp-operations-audit-event-scalar-where.input';

@InputType()
export class CspOperationsAuditEventUncheckedUpdateManyWithoutActorNestedInput {

    @Field(() => [CspOperationsAuditEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateWithoutActorInput)
    create?: Array<CspOperationsAuditEventCreateWithoutActorInput>;

    @Field(() => [CspOperationsAuditEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspOperationsAuditEventCreateOrConnectWithoutActorInput>;

    @Field(() => [CspOperationsAuditEventUpsertWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventUpsertWithWhereUniqueWithoutActorInput)
    upsert?: Array<CspOperationsAuditEventUpsertWithWhereUniqueWithoutActorInput>;

    @Field(() => CspOperationsAuditEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspOperationsAuditEventCreateManyActorInputEnvelope)
    createMany?: CspOperationsAuditEventCreateManyActorInputEnvelope;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventWhereUniqueInput], {nullable:true})
    @Type(() => CspOperationsAuditEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspOperationsAuditEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspOperationsAuditEventUpdateWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventUpdateWithWhereUniqueWithoutActorInput)
    update?: Array<CspOperationsAuditEventUpdateWithWhereUniqueWithoutActorInput>;

    @Field(() => [CspOperationsAuditEventUpdateManyWithWhereWithoutActorInput], {nullable:true})
    @Type(() => CspOperationsAuditEventUpdateManyWithWhereWithoutActorInput)
    updateMany?: Array<CspOperationsAuditEventUpdateManyWithWhereWithoutActorInput>;

    @Field(() => [CspOperationsAuditEventScalarWhereInput], {nullable:true})
    @Type(() => CspOperationsAuditEventScalarWhereInput)
    deleteMany?: Array<CspOperationsAuditEventScalarWhereInput>;
}
