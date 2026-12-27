import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentCreateManyReplacesAssignmentInput } from './csp-porter-assignment-create-many-replaces-assignment.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterAssignmentCreateManyReplacesAssignmentInputEnvelope {

    @Field(() => [CspPorterAssignmentCreateManyReplacesAssignmentInput], {nullable:false})
    @Type(() => CspPorterAssignmentCreateManyReplacesAssignmentInput)
    data!: Array<CspPorterAssignmentCreateManyReplacesAssignmentInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
