import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCreateManyAssignmentInput } from './csp-porter-assignment-event-create-many-assignment.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentEventCreateManyAssignmentInputEnvelope {

    @Field(() => [CspPorterAssignmentEventCreateManyAssignmentInput], {nullable:false})
    @Type(() => CspPorterAssignmentEventCreateManyAssignmentInput)
    data!: Array<CspPorterAssignmentEventCreateManyAssignmentInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
