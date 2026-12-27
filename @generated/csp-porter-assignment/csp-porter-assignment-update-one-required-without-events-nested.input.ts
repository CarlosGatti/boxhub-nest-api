import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateWithoutEventsInput } from './csp-porter-assignment-create-without-events.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentCreateOrConnectWithoutEventsInput } from './csp-porter-assignment-create-or-connect-without-events.input';
import { CspPorterAssignmentUpsertWithoutEventsInput } from './csp-porter-assignment-upsert-without-events.input';
import { Prisma } from '@prisma/client';
import { CspPorterAssignmentWhereUniqueInput } from './csp-porter-assignment-where-unique.input';
import { CspPorterAssignmentUpdateToOneWithWhereWithoutEventsInput } from './csp-porter-assignment-update-to-one-with-where-without-events.input';

@InputType()
export class CspPorterAssignmentUpdateOneRequiredWithoutEventsNestedInput {

    @Field(() => CspPorterAssignmentCreateWithoutEventsInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateWithoutEventsInput)
    create?: CspPorterAssignmentCreateWithoutEventsInput;

    @Field(() => CspPorterAssignmentCreateOrConnectWithoutEventsInput, {nullable:true})
    @Type(() => CspPorterAssignmentCreateOrConnectWithoutEventsInput)
    connectOrCreate?: CspPorterAssignmentCreateOrConnectWithoutEventsInput;

    @Field(() => CspPorterAssignmentUpsertWithoutEventsInput, {nullable:true})
    @Type(() => CspPorterAssignmentUpsertWithoutEventsInput)
    upsert?: CspPorterAssignmentUpsertWithoutEventsInput;

    @Field(() => CspPorterAssignmentWhereUniqueInput, {nullable:true})
    @Type(() => CspPorterAssignmentWhereUniqueInput)
    connect?: Prisma.AtLeast<CspPorterAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspPorterAssignmentUpdateToOneWithWhereWithoutEventsInput, {nullable:true})
    @Type(() => CspPorterAssignmentUpdateToOneWithWhereWithoutEventsInput)
    update?: CspPorterAssignmentUpdateToOneWithWhereWithoutEventsInput;
}
