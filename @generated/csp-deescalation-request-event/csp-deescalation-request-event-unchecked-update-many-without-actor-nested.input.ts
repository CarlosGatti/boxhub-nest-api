import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDeescalationRequestEventCreateWithoutActorInput } from './csp-deescalation-request-event-create-without-actor.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventCreateOrConnectWithoutActorInput } from './csp-deescalation-request-event-create-or-connect-without-actor.input';
import { CspDeescalationRequestEventUpsertWithWhereUniqueWithoutActorInput } from './csp-deescalation-request-event-upsert-with-where-unique-without-actor.input';
import { CspDeescalationRequestEventCreateManyActorInputEnvelope } from './csp-deescalation-request-event-create-many-actor-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspDeescalationRequestEventWhereUniqueInput } from './csp-deescalation-request-event-where-unique.input';
import { CspDeescalationRequestEventUpdateWithWhereUniqueWithoutActorInput } from './csp-deescalation-request-event-update-with-where-unique-without-actor.input';
import { CspDeescalationRequestEventUpdateManyWithWhereWithoutActorInput } from './csp-deescalation-request-event-update-many-with-where-without-actor.input';
import { CspDeescalationRequestEventScalarWhereInput } from './csp-deescalation-request-event-scalar-where.input';

@InputType()
export class CspDeescalationRequestEventUncheckedUpdateManyWithoutActorNestedInput {

    @Field(() => [CspDeescalationRequestEventCreateWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateWithoutActorInput)
    create?: Array<CspDeescalationRequestEventCreateWithoutActorInput>;

    @Field(() => [CspDeescalationRequestEventCreateOrConnectWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateOrConnectWithoutActorInput)
    connectOrCreate?: Array<CspDeescalationRequestEventCreateOrConnectWithoutActorInput>;

    @Field(() => [CspDeescalationRequestEventUpsertWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventUpsertWithWhereUniqueWithoutActorInput)
    upsert?: Array<CspDeescalationRequestEventUpsertWithWhereUniqueWithoutActorInput>;

    @Field(() => CspDeescalationRequestEventCreateManyActorInputEnvelope, {nullable:true})
    @Type(() => CspDeescalationRequestEventCreateManyActorInputEnvelope)
    createMany?: CspDeescalationRequestEventCreateManyActorInputEnvelope;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventWhereUniqueInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspDeescalationRequestEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspDeescalationRequestEventUpdateWithWhereUniqueWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventUpdateWithWhereUniqueWithoutActorInput)
    update?: Array<CspDeescalationRequestEventUpdateWithWhereUniqueWithoutActorInput>;

    @Field(() => [CspDeescalationRequestEventUpdateManyWithWhereWithoutActorInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventUpdateManyWithWhereWithoutActorInput)
    updateMany?: Array<CspDeescalationRequestEventUpdateManyWithWhereWithoutActorInput>;

    @Field(() => [CspDeescalationRequestEventScalarWhereInput], {nullable:true})
    @Type(() => CspDeescalationRequestEventScalarWhereInput)
    deleteMany?: Array<CspDeescalationRequestEventScalarWhereInput>;
}
