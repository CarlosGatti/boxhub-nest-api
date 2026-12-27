import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateWithoutAssignmentInput } from './csp-porter-assignment-event-create-without-assignment.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput } from './csp-porter-assignment-event-create-or-connect-without-assignment.input';
import { CspPorterAssignmentEventUpsertWithWhereUniqueWithoutAssignmentInput } from './csp-porter-assignment-event-upsert-with-where-unique-without-assignment.input';
import { CspPorterAssignmentEventCreateManyAssignmentInputEnvelope } from './csp-porter-assignment-event-create-many-assignment-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentEventWhereUniqueInput } from './csp-porter-assignment-event-where-unique.input';
import { CspPorterAssignmentEventUpdateWithWhereUniqueWithoutAssignmentInput } from './csp-porter-assignment-event-update-with-where-unique-without-assignment.input';
import { CspPorterAssignmentEventUpdateManyWithWhereWithoutAssignmentInput } from './csp-porter-assignment-event-update-many-with-where-without-assignment.input';
import { CspPorterAssignmentEventScalarWhereInput } from './csp-porter-assignment-event-scalar-where.input';

@InputType()
export class CspPorterAssignmentEventUncheckedUpdateManyWithoutAssignmentNestedInput {

    @Field(() => [CspPorterAssignmentEventCreateWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateWithoutAssignmentInput)
    create?: Array<CspPorterAssignmentEventCreateWithoutAssignmentInput>;

    @Field(() => [CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput)
    connectOrCreate?: Array<CspPorterAssignmentEventCreateOrConnectWithoutAssignmentInput>;

    @Field(() => [CspPorterAssignmentEventUpsertWithWhereUniqueWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventUpsertWithWhereUniqueWithoutAssignmentInput)
    upsert?: Array<CspPorterAssignmentEventUpsertWithWhereUniqueWithoutAssignmentInput>;

    @Field(() => CspPorterAssignmentEventCreateManyAssignmentInputEnvelope, {nullable:true})
    @Type(() => CspPorterAssignmentEventCreateManyAssignmentInputEnvelope)
    createMany?: CspPorterAssignmentEventCreateManyAssignmentInputEnvelope;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventWhereUniqueInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspPorterAssignmentEventWhereUniqueInput, 'id'>>;

    @Field(() => [CspPorterAssignmentEventUpdateWithWhereUniqueWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventUpdateWithWhereUniqueWithoutAssignmentInput)
    update?: Array<CspPorterAssignmentEventUpdateWithWhereUniqueWithoutAssignmentInput>;

    @Field(() => [CspPorterAssignmentEventUpdateManyWithWhereWithoutAssignmentInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventUpdateManyWithWhereWithoutAssignmentInput)
    updateMany?: Array<CspPorterAssignmentEventUpdateManyWithWhereWithoutAssignmentInput>;

    @Field(() => [CspPorterAssignmentEventScalarWhereInput], {nullable:true})
    @Type(() => CspPorterAssignmentEventScalarWhereInput)
    deleteMany?: Array<CspPorterAssignmentEventScalarWhereInput>;
}
